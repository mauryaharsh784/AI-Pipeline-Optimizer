import { randomUUID } from 'crypto'
import type { DebugLogLine, DebugResult, DebugScenario } from '../types'

function line(label: string, status: DebugLogLine['status'], t: number): DebugLogLine {
  return { id: randomUUID(), label, status, timestampMs: t }
}

export function runDebugScenario(scenario: DebugScenario): DebugResult {
  switch (scenario) {
    case 'timeout':
      return {
        scenario,
        title: 'Simulated Timeout',
        recovered: true,
        lines: [
          line('Planner', 'success', 0),
          line('Retriever', 'success', 220),
          line('Research Agent', 'success', 640),
          line('LLM Request — Timeout after 30s', 'error', 30000),
          line('Retry attempt 1/3 (backoff 1s)', 'warning', 31000),
          line('Retry attempt 2/3 (backoff 2s)', 'warning', 33000),
          line('LLM Request succeeded', 'success', 36400),
          line('Recovered successfully', 'success', 36500),
        ],
      }
    case 'json':
      return {
        scenario,
        title: 'Simulated Invalid JSON',
        recovered: true,
        lines: [
          line('Summarizer produced structured output request', 'info', 0),
          line('Expected: valid JSON matching response schema', 'info', 40),
          line('Received: malformed / truncated JSON', 'error', 120),
          line('Schema validation failed', 'error', 140),
          line('Auto-retry with stricter formatting instruction', 'warning', 900),
          line('Response parsed and validated', 'success', 1600),
          line('Recovered successfully', 'success', 1650),
        ],
      }
    case 'retrieval':
      return {
        scenario,
        title: 'Simulated Wrong Retrieval',
        recovered: false,
        rootCause: 'Incorrect retrieval ranking — the top-ranked chunk was semantically similar in wording but not in topic, so an irrelevant document outranked the correct one.',
        fix: [
          'Add a semantic reranking pass after initial vector retrieval',
          'Constrain retrieval to Top-K (K=5) instead of returning every match',
          'Apply a confidence filter and abstain or ask a clarifying question below threshold',
        ],
        lines: [
          line('User asked: "Who is the CEO of Google?"', 'info', 0),
          line('Retriever returned: "Microsoft Q3 Leadership Overview.pdf"', 'error', 180),
          line('Research Agent flagged low topical relevance', 'warning', 400),
          line('Answer generation blocked pending review', 'error', 420),
        ],
      }
    case 'api':
      return {
        scenario,
        title: 'Simulated API Failure',
        recovered: true,
        lines: [
          line('Planner', 'success', 0),
          line('Retriever', 'success', 210),
          line('LLM provider returned 503 Service Unavailable', 'error', 900),
          line('Circuit breaker opened for provider A', 'warning', 920),
          line('Failover to secondary provider B', 'warning', 1100),
          line('Research Agent completed via fallback provider', 'success', 2400),
          line('Recovered successfully', 'success', 2450),
        ],
      }
    case 'ratelimit':
      return {
        scenario,
        title: 'Simulated Rate Limit',
        recovered: true,
        lines: [
          line('Planner', 'success', 0),
          line('LLM Request — 429 Too Many Requests', 'error', 300),
          line('Reading Retry-After header: 2s', 'info', 320),
          line('Waiting 2000ms before retry', 'warning', 340),
          line('Retry attempt 1/3', 'warning', 2340),
          line('Request accepted, response streaming', 'success', 3100),
          line('Recovered successfully', 'success', 3150),
        ],
      }
  }
}
