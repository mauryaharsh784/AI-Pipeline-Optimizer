import { randomUUID } from 'crypto'
import type { LogEntry, PipelineRunResult } from './types'

const AGENTS = ['Planner', 'Retriever', 'Research Agent', 'Summarizer', 'Final Answer']

class LogStore {
  private logs: LogEntry[] = []

  seed() {
    if (this.logs.length > 0) return
    const now = Date.now()
    for (let i = 0; i < 24; i++) {
      const pipeline = i % 2 === 0 ? 'original' : 'optimized'
      const agent = AGENTS[i % AGENTS.length]
      const isError = i % 7 === 0
      this.logs.push({
        id: randomUUID(),
        timestamp: new Date(now - (24 - i) * 1000 * 60 * 7).toISOString(),
        pipeline,
        agent,
        inputTokens: pipeline === 'original' ? 18000 + i * 900 : 3200 + i * 140,
        outputTokens: 400 + i * 30,
        latencyMs: pipeline === 'original' ? 2200 + i * 90 : 700 + i * 40,
        status: isError ? 'error' : i % 5 === 0 ? 'warning' : 'success',
        retryCount: isError ? 2 : 0,
        error: isError ? 'Timeout after 30s' : undefined,
      })
    }
  }

  addFromRun(run: PipelineRunResult) {
    for (const s of run.steps) {
      this.logs.push({
        id: randomUUID(),
        timestamp: run.timestamp,
        pipeline: run.mode,
        agent: s.name,
        inputTokens: Math.round(run.inputTokens / run.steps.length),
        outputTokens: Math.round(run.outputTokens / run.steps.length),
        latencyMs: s.durationMs ?? 0,
        status: s.status === 'error' ? 'error' : 'success',
        retryCount: 0,
      })
    }
    // Keep the store bounded so memory usage stays predictable.
    if (this.logs.length > 500) {
      this.logs = this.logs.slice(this.logs.length - 500)
    }
  }

  all(): LogEntry[] {
    return [...this.logs].sort((a, b) => b.timestamp.localeCompare(a.timestamp))
  }
}

export const logStore = new LogStore()
logStore.seed()
