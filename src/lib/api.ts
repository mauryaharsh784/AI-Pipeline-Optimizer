import type {
  AnalyticsSummary,
  DebugResult,
  DebugScenario,
  LogEntry,
  PipelineRunResult,
} from '@/types'

const BASE = '/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error ?? `Request to ${path} failed with ${res.status}`)
  }
  return res.json() as Promise<T>
}

export const api = {
  runOriginal: (query: string) =>
    request<PipelineRunResult>('/pipeline/original', {
      method: 'POST',
      body: JSON.stringify({ query }),
    }),
  runOptimized: (query: string) =>
    request<PipelineRunResult>('/pipeline/optimized', {
      method: 'POST',
      body: JSON.stringify({ query }),
    }),
  analytics: () => request<AnalyticsSummary>('/analytics'),
  logs: (params?: { search?: string; pipeline?: string; status?: string }) => {
    const qs = new URLSearchParams()
    if (params?.search) qs.set('search', params.search)
    if (params?.pipeline) qs.set('pipeline', params.pipeline)
    if (params?.status) qs.set('status', params.status)
    const suffix = qs.toString() ? `?${qs.toString()}` : ''
    return request<{ logs: LogEntry[]; total: number }>(`/logs${suffix}`)
  },
  debug: (scenario: DebugScenario) =>
    request<DebugResult>(`/debug/${scenario}`, { method: 'POST' }),
}
