const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function rand(min: number, max: number) {
  return Math.round(min + Math.random() * (max - min))
}

export function buildAnalyticsSummary() {
  const tokenUsage = DAYS.map((label) => ({
    label,
    original: rand(85000, 118000),
    optimized: rand(14000, 22000),
  }))

  const cost = tokenUsage.map((d) => ({
    label: d.label,
    original: Math.round(d.original * 0.0000082 * 10000) / 10000,
    optimized: Math.round(d.optimized * 0.0000082 * 10000) / 10000,
  }))

  const latency = DAYS.map((label) => ({
    label,
    original: rand(10500, 13500),
    optimized: rand(3200, 4700),
  }))

  const successRate = [
    { name: 'Success', value: rand(88, 96) },
    { name: 'Retried', value: rand(3, 8) },
    { name: 'Failed', value: rand(1, 4) },
  ]

  const agentPerformance = [
    { agent: 'Planner', avgLatencyMs: rand(600, 900), successRate: rand(96, 99) },
    { agent: 'Retriever', avgLatencyMs: rand(800, 1200), successRate: rand(93, 98) },
    { agent: 'Research Agent', avgLatencyMs: rand(1000, 1600), successRate: rand(90, 97) },
    { agent: 'Summarizer', avgLatencyMs: rand(700, 1100), successRate: rand(95, 99) },
    { agent: 'Final Answer', avgLatencyMs: rand(600, 950), successRate: rand(97, 99) },
  ]

  const dailyRequests = DAYS.map((day) => ({ day, requests: rand(120, 480) }))

  const savingsOverTime = DAYS.map((day) => ({ day, savingsUsd: rand(140, 620) }))

  const totalSavingsUsd = Math.round(savingsOverTime.reduce((a, b) => a + b.savingsUsd, 0) * 100) / 100
  const avgOriginal = cost.reduce((a, b) => a + b.original, 0) / cost.length
  const avgOptimized = cost.reduce((a, b) => a + b.optimized, 0) / cost.length
  const totalSavingsPct = Math.round(((avgOriginal - avgOptimized) / avgOriginal) * 1000) / 10

  const avgResponseTimeMs = Math.round(
    latency.reduce((a, b) => a + (b.original + b.optimized) / 2, 0) / latency.length
  )

  return {
    tokenUsage,
    cost,
    latency,
    successRate,
    agentPerformance,
    dailyRequests,
    savingsOverTime,
    avgResponseTimeMs,
    totalSavingsUsd,
    totalSavingsPct,
  }
}
