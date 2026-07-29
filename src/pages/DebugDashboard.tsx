import { useState } from 'react'
import { clsx } from 'clsx'
import { AlertOctagon, Braces, Search, ServerCrash, Timer } from 'lucide-react'
import { api } from '@/lib/api'
import { StatusBadge } from '@/components/StatusBadge'
import { LogsPanel } from '@/components/LogsPanel'
import type { DebugResult, DebugScenario } from '@/types'

const SCENARIOS: { id: DebugScenario; label: string; icon: typeof Timer; description: string }[] = [
  { id: 'timeout', label: 'Simulate Timeout', icon: Timer, description: 'LLM request exceeds the timeout window' },
  { id: 'json', label: 'Simulate Invalid JSON', icon: Braces, description: 'Model returns malformed structured output' },
  { id: 'retrieval', label: 'Simulate Wrong Retrieval', icon: Search, description: 'Retriever ranks the wrong document first' },
  { id: 'api', label: 'Simulate API Failure', icon: ServerCrash, description: 'Upstream provider returns a 5xx error' },
  { id: 'ratelimit', label: 'Simulate Rate Limit', icon: AlertOctagon, description: 'Provider returns 429 Too Many Requests' },
]

export function DebugDashboard() {
  const [active, setActive] = useState<DebugScenario | null>(null)
  const [result, setResult] = useState<DebugResult | null>(null)
  const [loading, setLoading] = useState(false)

  async function run(scenario: DebugScenario) {
    setActive(scenario)
    setLoading(true)
    setResult(null)
    try {
      const res = await api.debug(scenario)
      setResult(res)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Debug Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm text-text-muted">
          Trigger common AI pipeline failure modes and see how the system detects, logs, and recovers
          from each one.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => void run(s.id)}
            className={clsx(
              'focus-ring glass flex flex-col items-start gap-2 rounded-2xl p-4 text-left transition-colors hover:bg-white/10',
              active === s.id && 'ring-1 ring-primary-light'
            )}
          >
            <s.icon size={18} className="text-primary-light" />
            <span className="text-sm font-semibold">{s.label}</span>
            <span className="text-xs text-text-faint">{s.description}</span>
          </button>
        ))}
      </div>

      {!result && !loading && (
        <div className="glass flex flex-col items-center justify-center gap-2 rounded-2xl py-16 text-center">
          <p className="text-sm text-text-muted">No scenario run yet</p>
          <p className="text-xs text-text-faint">Choose a failure mode above to see the debug trace.</p>
        </div>
      )}

      {loading && (
        <div className="glass animate-pulse-slow rounded-2xl py-16 text-center text-sm text-text-muted">
          Simulating failure…
        </div>
      )}

      {result && !loading && (
        <div className="animate-fade-up grid grid-cols-1 gap-5 lg:grid-cols-5">
          <div className="glass rounded-2xl p-5 sm:p-6 lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold">{result.title}</h3>
              <StatusBadge
                status={result.recovered ? 'success' : 'error'}
                label={result.recovered ? 'Recovered' : 'Unrecovered'}
              />
            </div>
            <ol className="space-y-2 font-mono text-xs">
              {result.lines.map((line) => (
                <li key={line.id} className="flex items-start gap-3 rounded-lg border border-white/5 bg-surface-2/60 px-3 py-2">
                  <span className="w-14 shrink-0 text-text-faint">+{line.timestampMs}ms</span>
                  <StatusBadge status={line.status} label="" />
                  <span
                    className={clsx(
                      line.status === 'error' && 'text-danger',
                      line.status === 'warning' && 'text-warning',
                      line.status === 'success' && 'text-success',
                      line.status === 'info' && 'text-text-muted'
                    )}
                  >
                    {line.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass rounded-2xl p-5 sm:p-6 lg:col-span-2">
            {result.rootCause ? (
              <>
                <h3 className="mb-3 text-sm font-semibold text-danger">Root cause</h3>
                <p className="mb-5 text-sm leading-relaxed text-text-muted">{result.rootCause}</p>
                <h3 className="mb-3 text-sm font-semibold text-success">Fix</h3>
                <ul className="space-y-2 text-sm text-text-muted">
                  {result.fix?.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-success">•</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h3 className="mb-3 text-sm font-semibold">Recovery strategy</h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  The pipeline detected the failure, applied automated retries with backoff, and
                  completed the request without user intervention. No manual fix is required for this
                  run — the retry policy handled it.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <LogsPanel />
    </div>
  )
}
