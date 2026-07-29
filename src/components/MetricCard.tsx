import type { LucideIcon } from 'lucide-react'
import { clsx } from 'clsx'

interface MetricCardProps {
  label: string
  value: string
  sublabel?: string
  icon?: LucideIcon
  tone?: 'default' | 'success' | 'warning' | 'danger' | 'accent'
  className?: string
}

const TONE_STYLES: Record<NonNullable<MetricCardProps['tone']>, string> = {
  default: 'text-text',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  accent: 'text-accent',
}

export function MetricCard({ label, value, sublabel, icon: Icon, tone = 'default', className }: MetricCardProps) {
  return (
    <div className={clsx('glass rounded-2xl p-4 sm:p-5 flex flex-col gap-2', className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-text-faint">{label}</span>
        {Icon && <Icon size={16} className="text-text-faint" />}
      </div>
      <span className={clsx('font-mono text-2xl font-semibold tabular-nums', TONE_STYLES[tone])}>{value}</span>
      {sublabel && <span className="text-xs text-text-muted">{sublabel}</span>}
    </div>
  )
}
