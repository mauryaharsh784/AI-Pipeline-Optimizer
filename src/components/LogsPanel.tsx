import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { api } from '@/lib/api'
import { StatusBadge } from './StatusBadge'
import type { LogEntry } from '@/types'

export function LogsPanel() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [search, setSearch] = useState('')
  const [pipeline, setPipeline] = useState<'' | 'original' | 'optimized'>('')
  const [status, setStatus] = useState<'' | 'success' | 'error' | 'warning'>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    const handle = setTimeout(() => {
      api
        .logs({ search: search || undefined, pipeline: pipeline || undefined, status: status || undefined })
        .then((res) => !cancelled && setLogs(res.logs))
        .finally(() => !cancelled && setLoading(false))
    }, 200)
    return () => {
      cancelled = true
      clearTimeout(handle)
    }
  }, [search, pipeline, status])

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-sm font-semibold">Execution logs</h3>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-faint" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search logs…"
              className="focus-ring w-full rounded-lg border border-white/10 bg-surface-2/80 py-1.5 pl-8 pr-3 text-xs sm:w-48"
            />
          </div>
          <select
            value={pipeline}
            onChange={(e) => setPipeline(e.target.value as typeof pipeline)}
            className="focus-ring rounded-lg border border-white/10 bg-surface-2/80 px-2 py-1.5 text-xs"
          >
            <option value="">All pipelines</option>
            <option value="original">Original</option>
            <option value="optimized">Optimized</option>
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as typeof status)}
            className="focus-ring rounded-lg border border-white/10 bg-surface-2/80 px-2 py-1.5 text-xs"
          >
            <option value="">All statuses</option>
            <option value="success">Success</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-white/10 text-text-faint">
              <th className="py-2 pr-4 font-medium">Timestamp</th>
              <th className="py-2 pr-4 font-medium">Pipeline</th>
              <th className="py-2 pr-4 font-medium">Agent</th>
              <th className="py-2 pr-4 font-medium">Input</th>
              <th className="py-2 pr-4 font-medium">Output</th>
              <th className="py-2 pr-4 font-medium">Latency</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 pr-4 font-medium">Retries</th>
              <th className="py-2 pr-4 font-medium">Error</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={9} className="py-6 text-center text-text-faint">
                  Loading logs…
                </td>
              </tr>
            )}
            {!loading && logs.length === 0 && (
              <tr>
                <td colSpan={9} className="py-6 text-center text-text-faint">
                  No logs match your filters.
                </td>
              </tr>
            )}
            {!loading &&
              logs.map((log) => (
                <tr key={log.id} className="border-b border-white/5 font-mono text-text-muted hover:bg-white/[0.03]">
                  <td className="py-2 pr-4 whitespace-nowrap">{new Date(log.timestamp).toLocaleTimeString()}</td>
                  <td className="py-2 pr-4 capitalize">{log.pipeline}</td>
                  <td className="py-2 pr-4 font-sans text-text">{log.agent}</td>
                  <td className="py-2 pr-4 tabular-nums">{log.inputTokens.toLocaleString()}</td>
                  <td className="py-2 pr-4 tabular-nums">{log.outputTokens.toLocaleString()}</td>
                  <td className="py-2 pr-4 tabular-nums">{log.latencyMs}ms</td>
                  <td className="py-2 pr-4">
                    <StatusBadge status={log.status} />
                  </td>
                  <td className="py-2 pr-4 tabular-nums">{log.retryCount}</td>
                  <td className="py-2 pr-4 text-danger">{log.error ?? '—'}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
