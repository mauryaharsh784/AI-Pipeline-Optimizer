import { useEffect, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { api } from '@/lib/api'
import type { AnalyticsSummary } from '@/types'
import { MetricCard } from '@/components/MetricCard'
import { Clock, PiggyBank, TrendingDown } from 'lucide-react'

const TOOLTIP_STYLE = { background: '#18181b', border: '1px solid #27272a', borderRadius: 12, fontSize: 12 }
const PIE_COLORS = ['#22c55e', '#f59e0b', '#ef4444']

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <h3 className="mb-4 text-sm font-semibold">{title}</h3>
      {children}
    </div>
  )
}

export function Analytics() {
  const [data, setData] = useState<AnalyticsSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api
      .analytics()
      .then((res) => !cancelled && setData(res))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  if (loading || !data) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="mt-2 text-sm text-text-muted">Aggregate performance across every pipeline run this week.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Avg response time"
          value={`${(data.avgResponseTimeMs / 1000).toFixed(1)}s`}
          icon={Clock}
        />
        <MetricCard
          label="Total savings"
          value={`$${data.totalSavingsUsd.toFixed(2)}`}
          sublabel="this week"
          icon={PiggyBank}
          tone="success"
        />
        <MetricCard
          label="Cost reduction"
          value={`${data.totalSavingsPct}%`}
          icon={TrendingDown}
          tone="accent"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartCard title="Token usage (original vs optimized)">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data.tokenUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="label" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="original" name="Original" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.2} />
              <Area type="monotone" dataKey="optimized" name="Optimized" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Cost per day (USD)">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data.cost}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="label" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="original" name="Original" stroke="#4f46e5" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="optimized" name="Optimized" stroke="#06b6d4" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Latency (ms)">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data.latency}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="label" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="original" name="Original" stroke="#f59e0b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="optimized" name="Optimized" stroke="#22c55e" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Pipeline success rate">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={data.successRate} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {data.successRate.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Agent performance (avg latency)">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.agentPerformance} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
              <XAxis type="number" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="agent" stroke="#a1a1aa" fontSize={11} width={100} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="avgLatencyMs" name="Avg latency (ms)" fill="#818cf8" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Daily requests & savings">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.dailyRequests.map((d, i) => ({ ...d, savingsUsd: data.savingsOverTime[i]?.savingsUsd ?? 0 }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="day" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="requests" name="Requests" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="savingsUsd" name="Savings ($)" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}
