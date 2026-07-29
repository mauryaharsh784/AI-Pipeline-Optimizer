export type PipelineMode = 'original' | 'optimized'

export type AgentStatus = 'pending' | 'running' | 'success' | 'error' | 'retrying'

export interface AgentStep {
  id: string
  name: string
  status: AgentStatus
  durationMs?: number
  detail?: string
}

export interface PipelineRunResult {
  mode: PipelineMode
  query: string
  steps: AgentStep[]
  inputTokens: number
  outputTokens: number
  totalTokens: number
  latencyMs: number
  estimatedCostUsd: number
  answer: string
  optimizations?: string[]
  timestamp: string
  runId: string
}

export interface ComparisonSummary {
  original: PipelineRunResult
  optimized: PipelineRunResult
  tokenReductionPct: number
  costSavingsPct: number
  latencyImprovementPct: number
}

export interface LogEntry {
  id: string
  timestamp: string
  pipeline: PipelineMode
  agent: string
  inputTokens: number
  outputTokens: number
  latencyMs: number
  status: 'success' | 'error' | 'warning'
  retryCount: number
  error?: string
}

export type DebugScenario =
  | 'timeout'
  | 'json'
  | 'retrieval'
  | 'api'
  | 'ratelimit'

export interface DebugLogLine {
  id: string
  label: string
  status: 'success' | 'error' | 'warning' | 'info'
  timestampMs: number
}

export interface DebugResult {
  scenario: DebugScenario
  title: string
  lines: DebugLogLine[]
  rootCause?: string
  fix?: string[]
  recovered: boolean
}

export interface AnalyticsPoint {
  label: string
  original: number
  optimized: number
}

export interface AnalyticsSummary {
  tokenUsage: AnalyticsPoint[]
  cost: AnalyticsPoint[]
  latency: AnalyticsPoint[]
  successRate: { name: string; value: number }[]
  agentPerformance: { agent: string; avgLatencyMs: number; successRate: number }[]
  dailyRequests: { day: string; requests: number }[]
  savingsOverTime: { day: string; savingsUsd: number }[]
  avgResponseTimeMs: number
  totalSavingsUsd: number
  totalSavingsPct: number
}

export interface Settings {
  model: string
  temperature: number
  maxTokens: number
  topKDocuments: number
  summaryLength: number
  enableCache: boolean
  enableRetries: boolean
  darkMode: boolean
}
