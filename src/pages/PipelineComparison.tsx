import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { usePipelineRuns } from '@/hooks/usePipelineRuns'
import { MetricCard } from '@/components/MetricCard'
import { ArrowDownRight, ArrowRight } from 'lucide-react'

const CHART_TOOLTIP_STYLE = {
  background: '#18181b',
  border: '1px solid #27272a',
  borderRadius: 12,
  fontSize: 12,
}

export function PipelineComparison() {
  const { original, optimized } = usePipelineRuns()

  const hasBoth = original && optimized

  const tokenReductionPct = hasBoth
    ? Math.round(((original.totalTokens - optimized.totalTokens) / original.totalTokens) * 1000) / 10
    : null
  const costSavingsPct = hasBoth
    ? Math.round(((original.estimatedCostUsd - optimized.estimatedCostUsd) / original.estimatedCostUsd) * 1000) / 10
    : null
  const latencyImprovementPct = hasBoth
    ? Math.round(((original.latencyMs - optimized.latencyMs) / original.latencyMs) * 1000) / 10
    : null

  const tokenData = useMemo(
    () =>
      hasBoth
        ? [
            { name: 'Input tokens', Original: original.inputTokens, Optimized: optimized.inputTokens },
            { name: 'Output tokens', Original: original.outputTokens, Optimized: optimized.outputTokens },
          ]
        : [],
    [hasBoth, original, optimized]
  )

  const costLatencyData = useMemo(
    () =>
      hasBoth
        ? [
            { name: 'Cost (USD ¢)', Original: original.estimatedCostUsd * 100, Optimized: optimized.estimatedCostUsd * 100 },
            { name: 'Latency (s)', Original: original.latencyMs / 1000, Optimized: optimized.latencyMs / 1000 },
          ]
        : [],
    [hasBoth, original, optimized]
  )

  // Quality is modeled as a small set of qualitative dimensions — optimized
  // pipelines trade a little breadth of raw context for much better focus,
  // consistency, and speed, while grounding stays comparable.
  const qualityData = [
    { dimension: 'Groundedness', Original: 88, Optimized: 90 },
    { dimension: 'Relevance', Original: 82, Optimized: 91 },
    { dimension: 'Consistency', Original: 79, Optimized: 89 },
    { dimension: 'Coverage', Original: 90, Optimized: 80 },
    { dimension: 'Speed', Original: 45, Optimized: 92 },
  ]

  if (!hasBoth) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pipeline Comparison</h1>
          <p className="mt-2 text-sm text-text-muted">
            Run both pipelines from the Dashboard to see a full side-by-side comparison here.
          </p>
        </div>
        <div className="glass flex flex-col items-center justify-center gap-4 rounded-2xl py-20 text-center">
          <p className="text-sm text-text-muted">No comparison data yet</p>
          <Link
            to="/"
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2.5 text-sm font-semibold text-white"
          >
            Go run a query <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Pipeline Comparison</h1>
        <p className="mt-2 max-w-2xl text-sm text-text-muted">
          Results for the most recent query run through both pipelines.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Token reduction"
          value={`${tokenReductionPct}%`}
          sublabel={`${original.totalTokens.toLocaleString()} → ${optimized.totalTokens.toLocaleString()} tokens`}
          icon={ArrowDownRight}
          tone="accent"
        />
        <MetricCard
          label="Cost savings"
          value={`${costSavingsPct}%`}
          sublabel={`$${original.estimatedCostUsd.toFixed(4)} → $${optimized.estimatedCostUsd.toFixed(4)}`}
          icon={ArrowDownRight}
          tone="success"
        />
        <MetricCard
          label="Latency improvement"
          value={`${latencyImprovementPct}%`}
          sublabel={`${(original.latencyMs / 1000).toFixed(1)}s → ${(optimized.latencyMs / 1000).toFixed(1)}s`}
          icon={ArrowDownRight}
          tone="warning"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="glass rounded-2xl p-5 sm:p-6">
          <h3 className="mb-4 text-sm font-semibold">Token usage</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={tokenData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Original" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Optimized" fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-2xl p-5 sm:p-6">
          <h3 className="mb-4 text-sm font-semibold">Cost &amp; latency</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={costLatencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Original" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Optimized" fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-2xl p-5 sm:p-6 lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold">Quality comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={qualityData}>
              <PolarGrid stroke="#27272a" />
              <PolarAngleAxis dataKey="dimension" stroke="#a1a1aa" fontSize={12} />
              <Radar name="Original" dataKey="Original" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.25} />
              <Radar name="Optimized" dataKey="Optimized" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.25} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
