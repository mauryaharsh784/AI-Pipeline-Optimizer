import { clsx } from 'clsx'
import { ArrowDownToLine, ArrowUpFromLine, Clock, DollarSign, Sparkles } from 'lucide-react'
import { MetricCard } from './MetricCard'
import { PipelineFlow } from './PipelineFlow'
import type { PipelineRunResult } from '@/types'

interface PipelineResultPanelProps {
  title: string
  subtitle: string
  result: PipelineRunResult | null
  loading: boolean
  error: string | null
  accent: 'primary' | 'accent'
}

export function PipelineResultPanel({ title, subtitle, result, loading, error, accent }: PipelineResultPanelProps) {
  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-base font-semibold">
            <span className={clsx('h-2 w-2 rounded-full', accent === 'primary' ? 'bg-primary' : 'bg-accent')} />
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-text-muted">{subtitle}</p>
        </div>
        {loading && (
          <span className="animate-pulse-slow font-mono text-xs text-text-faint">running…</span>
        )}
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {!result && !loading && !error && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 py-14 text-center">
          <p className="text-sm text-text-muted">No run yet</p>
          <p className="mt-1 text-xs text-text-faint">Enter a query above and run this pipeline.</p>
        </div>
      )}

      {loading && !result && (
        <div className="space-y-3">
          <div className="h-16 animate-pulse rounded-xl bg-white/5" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-2xl bg-white/5" />
            ))}
          </div>
        </div>
      )}

      {result && (
        <div className="animate-fade-up space-y-5">
          <div className="overflow-x-auto pb-1">
            <PipelineFlow steps={result.steps} compact />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetricCard label="Input tokens" value={result.inputTokens.toLocaleString()} icon={ArrowDownToLine} />
            <MetricCard label="Output tokens" value={result.outputTokens.toLocaleString()} icon={ArrowUpFromLine} />
            <MetricCard label="Latency" value={`${(result.latencyMs / 1000).toFixed(1)}s`} icon={Clock} />
            <MetricCard label="Est. cost" value={`$${result.estimatedCostUsd.toFixed(4)}`} icon={DollarSign} tone="success" />
          </div>

          {result.optimizations && (
            <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-accent">
                <Sparkles size={13} /> Optimizations applied
              </p>
              <ul className="space-y-1 text-xs text-text-muted">
                {result.optimizations.map((o) => (
                  <li key={o}>• {o}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-text-faint">Answer</p>
            <p className="rounded-xl border border-white/5 bg-surface-2/60 p-3 text-sm leading-relaxed text-text-muted">
              {result.answer}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
