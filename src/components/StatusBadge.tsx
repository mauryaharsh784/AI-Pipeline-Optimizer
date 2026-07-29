import { clsx } from 'clsx'
import { CheckCircle2, XCircle, AlertTriangle, Loader2, Circle, RefreshCw } from 'lucide-react'

type Status = 'success' | 'error' | 'warning' | 'info' | 'pending' | 'running' | 'retrying'

const CONFIG: Record<Status, { icon: typeof CheckCircle2; classes: string; text: string }> = {
  success: { icon: CheckCircle2, classes: 'text-success bg-success/10 border-success/20', text: 'Success' },
  error: { icon: XCircle, classes: 'text-danger bg-danger/10 border-danger/20', text: 'Error' },
  warning: { icon: AlertTriangle, classes: 'text-warning bg-warning/10 border-warning/20', text: 'Warning' },
  info: { icon: Circle, classes: 'text-accent bg-accent/10 border-accent/20', text: 'Info' },
  pending: { icon: Circle, classes: 'text-text-faint bg-white/5 border-white/10', text: 'Pending' },
  running: { icon: Loader2, classes: 'text-primary-light bg-primary/10 border-primary/20', text: 'Running' },
  retrying: { icon: RefreshCw, classes: 'text-warning bg-warning/10 border-warning/20', text: 'Retrying' },
}

export function StatusBadge({ status, label }: { status: Status; label?: string }) {
  const cfg = CONFIG[status]
  const Icon = cfg.icon
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        cfg.classes
      )}
    >
      <Icon size={12} className={clsx((status === 'running') && 'animate-spin')} />
      {label ?? cfg.text}
    </span>
  )
}
