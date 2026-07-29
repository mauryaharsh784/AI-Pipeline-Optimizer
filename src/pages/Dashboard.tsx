import { Play, Zap } from 'lucide-react'
import { usePipelineRuns } from '@/hooks/usePipelineRuns'
import { PipelineResultPanel } from '@/components/PipelineResultPanel'

export function Dashboard() {
  const {
    query,
    setQuery,
    original,
    optimized,
    loadingOriginal,
    loadingOptimized,
    errorOriginal,
    errorOptimized,
    runOriginal,
    runOptimized,
  } = usePipelineRuns()

  return (
    <div className="space-y-8">
      <section className="animate-fade-up">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">Live pipeline demo</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          AI <span className="text-gradient">Pipeline Optimizer</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-text-muted sm:text-base">
          Compare expensive AI pipelines against optimized pipelines with real-time metrics. Run the
          same query through both and see the token, latency, and cost difference instantly.
        </p>
      </section>

      <section className="glass animate-fade-up rounded-2xl p-5 sm:p-6">
        <label htmlFor="query" className="mb-2 block text-xs font-medium uppercase tracking-wider text-text-faint">
          Query
        </label>
        <textarea
          id="query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={3}
          placeholder="Ask something the pipeline should research and answer…"
          className="focus-ring w-full resize-none rounded-xl border border-white/10 bg-surface-2/80 px-4 py-3 text-sm text-text placeholder:text-text-faint"
        />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => void runOriginal()}
            disabled={loadingOriginal || !query.trim()}
            className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface-2 px-4 py-2.5 text-sm font-medium text-text transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play size={15} />
            Run Original Pipeline
          </button>
          <button
            onClick={() => void runOptimized()}
            disabled={loadingOptimized || !query.trim()}
            className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Zap size={15} />
            Run Optimized Pipeline
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <PipelineResultPanel
          title="Original Pipeline"
          subtitle="Full history · full documents · repeated system prompts"
          result={original}
          loading={loadingOriginal}
          error={errorOriginal}
          accent="primary"
        />
        <PipelineResultPanel
          title="Optimized Pipeline"
          subtitle="Summarized history · top-5 chunks · cached shared prompt"
          result={optimized}
          loading={loadingOptimized}
          error={errorOptimized}
          accent="accent"
        />
      </section>
    </div>
  )
}
