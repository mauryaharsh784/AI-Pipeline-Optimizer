import { GitBranch, Play, ShieldCheck, Hammer, Container, Rocket } from 'lucide-react'
import type { AgentStep } from '@/types'

const PIPELINE_STAGES: AgentStep[] = [
  { id: 'push', name: 'Git Push', status: 'success' },
  { id: 'actions', name: 'GitHub Actions', status: 'success' },
  { id: 'lint', name: 'Lint', status: 'success' },
  { id: 'tests', name: 'Tests', status: 'success' },
  { id: 'build', name: 'Build', status: 'success' },
  { id: 'deploy', name: 'Deploy to Staging', status: 'success' },
]

const JOBS = [
  { icon: GitBranch, title: 'Install', detail: 'npm ci for both the frontend and server workspaces, with dependency caching keyed on the lockfile.' },
  { icon: ShieldCheck, title: 'Lint', detail: 'ESLint across src/ and server/src, failing the build on any warning-level rule violation.' },
  { icon: Play, title: 'Tests', detail: 'Jest + Supertest for the API, Jest + React Testing Library for components, run with coverage.' },
  { icon: Hammer, title: 'Build', detail: 'vite build for the frontend bundle and tsc -p for the server, producing static assets and dist/.' },
  { icon: Container, title: 'Docker Build', detail: 'Multi-stage Docker image build for the server, tagged with the commit SHA.' },
  { icon: Rocket, title: 'Deploy', detail: 'Deploys the built frontend and server image to Render on pushes to main.' },
]

export function CICD() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">CI/CD</h1>
        <p className="mt-2 max-w-2xl text-sm text-text-muted">
          Every push runs through the same automated pipeline: install, lint, test, build, containerize,
          and deploy. Nothing reaches staging without passing all four gates.
        </p>
      </div>

      <div className="glass rounded-2xl p-6 sm:p-8">
        <h3 className="mb-6 text-sm font-semibold">Deployment flow</h3>
        <div className="overflow-x-auto pb-2">
          <PipelineFlowVertical />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {JOBS.map((job) => (
          <div key={job.title} className="glass rounded-2xl p-5">
            <job.icon size={18} className="mb-3 text-primary-light" />
            <h4 className="text-sm font-semibold">{job.title}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-text-muted">{job.detail}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-5 sm:p-6">
        <h3 className="mb-3 text-sm font-semibold">.github/workflows/ci.yml</h3>
        <pre className="overflow-x-auto rounded-xl border border-white/5 bg-surface-2/80 p-4 font-mono text-xs leading-relaxed text-text-muted">
{`name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  install-lint-test-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: cd server && npm ci
      - run: npm run lint
      - run: npm run test -- --run
      - run: cd server && npm test
      - run: npm run build
      - run: cd server && npm run build

  docker-build-deploy:
    needs: install-lint-test-build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t pipeline-optimizer-server ./server
      - name: Deploy to Render
        run: curl -fsSL "$RENDER_DEPLOY_HOOK_URL"
        env:
          RENDER_DEPLOY_HOOK_URL: \${{ secrets.RENDER_DEPLOY_HOOK_URL }}`}
        </pre>
      </div>
    </div>
  )
}

function PipelineFlowVertical() {
  return (
    <div className="flex min-w-max items-center gap-1.5 sm:gap-3">
      {PIPELINE_STAGES.map((stage, i) => (
        <div key={stage.id} className="flex items-center gap-1.5 sm:gap-3">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 font-mono text-xs font-semibold text-primary-light shadow-[0_0_24px_-8px_rgba(79,70,229,0.6)]">
              {i + 1}
            </div>
            <span className="w-20 text-center text-[11px] font-medium text-text-muted">{stage.name}</span>
          </div>
          {i < PIPELINE_STAGES.length - 1 && (
            <svg width="32" height="2" className="mb-6 shrink-0 overflow-visible">
              <line x1="0" y1="1" x2="32" y2="1" stroke="url(#ciGradient)" strokeWidth="2" strokeDasharray="5 5" className="animate-flow" />
              <defs>
                <linearGradient id="ciGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}
