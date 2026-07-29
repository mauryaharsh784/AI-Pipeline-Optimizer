import { randomUUID } from 'crypto'
import type { AgentStep, PipelineRunResult, PipelineMode } from '../types'

// Simple, transparent pricing model (USD per 1K tokens), loosely modeled on
// contemporary hosted LLM pricing so the numbers feel realistic.
export const PRICING = {
  inputPer1K: 0.003,
  outputPer1K: 0.015,
}

function jitter(base: number, spreadPct: number) {
  const spread = base * spreadPct
  return Math.round(base + (Math.random() * 2 - 1) * spread)
}

function cost(inputTokens: number, outputTokens: number) {
  const c = (inputTokens / 1000) * PRICING.inputPer1K + (outputTokens / 1000) * PRICING.outputPer1K
  return Math.round(c * 10000) / 10000
}

function step(
  steps: AgentStep[],
  id: string,
  name: string,
  durationMs: number,
  detail?: string
) {
  steps.push({ id, name, status: 'success', durationMs, detail })
}

export async function runOriginalPipeline(query: string): Promise<PipelineRunResult> {
  const steps: AgentStep[] = []
  const t0 = Date.now()

  // Original pipeline resends the entire conversation history, the entire
  // document set, and a large repeated system prompt on every single agent
  // call — this is the "expensive" baseline.
  const baseDocs = 42
  const historyTurns = 18
  const systemPromptTokens = 2200

  const inputTokens = jitter(
    systemPromptTokens * 5 /* re-sent at every agent hop */ +
      baseDocs * 1800 /* full documents, not chunks */ +
      historyTurns * 620 /* full conversation history, every hop */ +
      query.length * 2,
    0.06
  )
  const outputTokens = jitter(2500, 0.08)
  const latencyMs = jitter(12000, 0.1)

  step(steps, 'planner', 'Planner', 1800, 'Decomposed query using the full 2.2K-token system prompt')
  step(steps, 'retriever', 'Retriever', 2600, `Fetched ${baseDocs} full documents (no chunking)`)
  step(steps, 'research', 'Research Agent', 3400, `Re-sent ${historyTurns} full turns of conversation history`)
  step(steps, 'summarizer', 'Summarizer', 2200, 'Summarized over full, unfiltered context window')
  step(steps, 'final', 'Final Answer', 2000, 'Composed answer from complete raw context')

  const answer = synthesizeAnswer(query)

  return {
    mode: 'original',
    query,
    steps,
    inputTokens,
    outputTokens,
    totalTokens: inputTokens + outputTokens,
    latencyMs,
    estimatedCostUsd: cost(inputTokens, outputTokens),
    answer,
    timestamp: new Date(t0).toISOString(),
    runId: randomUUID(),
  }
}

export async function runOptimizedPipeline(query: string): Promise<PipelineRunResult> {
  const steps: AgentStep[] = []
  const t0 = Date.now()

  const topKChunks = 5
  const compressedSummaryTokens = 180
  const sharedSystemPromptTokens = 350 // sent once, cached

  const inputTokens = jitter(
    sharedSystemPromptTokens +
      topKChunks * 420 /* top-5 semantic chunks only */ +
      compressedSummaryTokens /* compressed conversation summary */ +
      query.length * 2,
    0.07
  )
  const outputTokens = jitter(2400, 0.08)
  const latencyMs = jitter(4000, 0.12)

  step(steps, 'planner', 'Planner', 700, 'Decomposed query using cached, shared system prompt')
  step(steps, 'retriever', 'Retriever', 900, `Selected top-${topKChunks} semantic chunks via reranking`)
  step(steps, 'research', 'Research Agent', 1100, 'Used compressed conversation summary instead of full history')
  step(steps, 'summarizer', 'Summarizer', 800, 'Summarized only the top-ranked, deduplicated context')
  step(steps, 'final', 'Final Answer', 700, 'Composed answer from compact, high-signal context')

  const answer = synthesizeAnswer(query)

  return {
    mode: 'optimized',
    query,
    steps,
    inputTokens,
    outputTokens,
    totalTokens: inputTokens + outputTokens,
    latencyMs,
    estimatedCostUsd: cost(inputTokens, outputTokens),
    answer,
    optimizations: [
      'Conversation summarization (full history → compressed summary)',
      'Context compression (all documents → top-5 semantic chunks)',
      'Shared, cached system prompt (sent once, not per agent hop)',
      'Duplicate context removal before the final synthesis step',
    ],
    timestamp: new Date(t0).toISOString(),
    runId: randomUUID(),
  }
}

function synthesizeAnswer(query: string): string {
  const trimmed = query.trim()
  if (!trimmed) {
    return 'No query was provided, so the pipeline returned a clarifying prompt asking the user for a question.'
  }
  return `Based on the retrieved context, here is a synthesized answer to: "${trimmed.slice(
    0,
    140
  )}${trimmed.length > 140 ? '…' : ''}" — the pipeline combined the top-ranked evidence with the planner's decomposition to produce a grounded, concise response.`
}

export function pipelineModeLabel(mode: PipelineMode) {
  return mode === 'original' ? 'Original' : 'Optimized'
}
