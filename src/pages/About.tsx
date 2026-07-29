import { BarChart3, Bug, GitCompare, LayoutDashboard, Rocket } from 'lucide-react'

const SECTIONS = [
  {
    icon: LayoutDashboard,
    title: 'Dashboard',
    body: 'Run the same query through an intentionally expensive pipeline and an optimized one, and watch token counts, latency, and cost update live.',
  },
  {
    icon: GitCompare,
    title: 'Pipeline Comparison',
    body: 'A side-by-side breakdown of token reduction, cost savings, latency improvement, and answer quality across five dimensions.',
  },
  {
    icon: Bug,
    title: 'Debug Dashboard',
    body: 'Five common AI pipeline failure modes — timeouts, malformed JSON, bad retrieval, upstream API failures, and rate limits — with full recovery traces.',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    body: 'Aggregate charts covering token usage, cost, latency, success rate, per-agent performance, and daily request volume.',
  },
  {
    icon: Rocket,
    title: 'CI/CD',
    body: 'A real GitHub Actions workflow — install, lint, test, build, Docker build, and deploy — documented alongside the pipeline diagram.',
  },
]

export function About() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">About this project</h1>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">
          The AI Pipeline Optimizer &amp; Debug Dashboard is a demonstration app built to show three
          things side by side: how much waste typically hides in a naive AI agent pipeline, how
          straightforward optimizations remove it, and what it looks like to observe and debug that
          pipeline once it is in production.
        </p>
      </div>

      <div className="glass rounded-2xl p-6">
        <h3 className="mb-4 text-sm font-semibold">What "optimized" means here</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-primary-light">Conversation summarization</p>
            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              Instead of resending every prior turn on every agent hop, the optimized pipeline
              compresses conversation history into a short running summary.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-accent">Context compression</p>
            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              Instead of sending every retrieved document in full, the optimized pipeline reranks and
              keeps only the top-5 semantic chunks that are actually relevant to the query.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {SECTIONS.map((s) => (
          <div key={s.title} className="glass flex items-start gap-4 rounded-2xl p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
              <s.icon size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold">{s.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-text-muted">{s.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 text-xs text-text-faint">
        Built with React 19, Vite, TypeScript, Tailwind CSS, Recharts, and an Express + TypeScript API.
        All token counts and costs are realistic simulations, not live model calls.
      </div>
    </div>
  )
}
