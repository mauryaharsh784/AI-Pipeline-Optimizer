import { clsx } from 'clsx'
import type { AgentStep } from '@/types'

interface PipelineFlowProps {
  steps: AgentStep[]
  failedStepId?: string
  orientation?: 'horizontal' | 'vertical'
  compact?: boolean
}

/**
 * The signature visual for this app: a connected node graph representing the
 * agent pipeline (User → Planner → Retriever → Research → Summarizer →
 * Final Answer). Used on the Dashboard, Debug Dashboard, and CI/CD pages so
 * the "flow" motif carries through the whole product.
 */
export function PipelineFlow({ steps, failedStepId, orientation = 'horizontal', compact = false }: PipelineFlowProps) {
  const isVertical = orientation === 'vertical'

  return (
    <div
      className={clsx(
        'flex w-full',
        isVertical ? 'flex-col items-start gap-0' : 'flex-row items-center gap-0 overflow-x-auto'
      )}
    >
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1
        const isFailed = step.id === failedStepId || step.status === 'error'
        const isSuccess = step.status === 'success' && !isFailed

        return (
          <div key={step.id} className={clsx('flex', isVertical ? 'flex-col items-start' : 'flex-row items-center flex-shrink-0')}>
            <div className={clsx('flex flex-col items-center', isVertical && 'flex-row items-center gap-3')}>
              <div
                className={clsx(
                  'flex items-center justify-center rounded-2xl border font-mono font-semibold transition-colors',
                  compact ? 'h-11 w-11 text-xs' : 'h-16 w-16 text-sm',
                  isFailed
                    ? 'border-danger/50 bg-danger/10 text-danger shadow-[0_0_24px_-6px_rgba(239,68,68,0.6)]'
                    : isSuccess
                      ? 'border-success/40 bg-success/10 text-success shadow-[0_0_24px_-8px_rgba(34,197,94,0.5)]'
                      : 'border-white/10 bg-surface text-text-faint'
                )}
              >
                {i + 1}
              </div>
              <span className={clsx('text-center font-medium text-text-muted', compact ? 'mt-1.5 text-[10px]' : 'mt-2 text-xs', isVertical && 'mt-0 text-left')}>
                {step.name}
              </span>
            </div>

            {!isLast && (
              <div
                className={clsx(
                  isVertical ? 'ml-[22px] my-1 h-6 w-px' : 'mx-1.5 sm:mx-3 h-px flex-1',
                  isVertical ? 'min-h-[16px]' : 'min-w-[24px] sm:min-w-[36px]'
                )}
              >
                <svg width="100%" height="100%" className="overflow-visible" preserveAspectRatio="none">
                  <line
                    x1="0"
                    y1="0"
                    x2={isVertical ? '0' : '100%'}
                    y2={isVertical ? '100%' : '0'}
                    stroke={isFailed ? '#ef4444' : 'url(#flowGradient)'}
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="animate-flow"
                  />
                  <defs>
                    <linearGradient id="flowGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
