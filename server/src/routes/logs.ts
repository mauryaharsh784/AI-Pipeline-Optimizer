import { Router } from 'express'
import { logStore } from '../store'

export const logsRouter = Router()

logsRouter.get('/', (req, res) => {
  const { search, pipeline, status } = req.query
  let logs = logStore.all()

  if (typeof pipeline === 'string' && (pipeline === 'original' || pipeline === 'optimized')) {
    logs = logs.filter((l) => l.pipeline === pipeline)
  }

  if (typeof status === 'string' && ['success', 'error', 'warning'].includes(status)) {
    logs = logs.filter((l) => l.status === status)
  }

  if (typeof search === 'string' && search.trim()) {
    const q = search.trim().toLowerCase()
    logs = logs.filter(
      (l) =>
        l.agent.toLowerCase().includes(q) ||
        l.pipeline.toLowerCase().includes(q) ||
        l.status.toLowerCase().includes(q) ||
        (l.error ?? '').toLowerCase().includes(q)
    )
  }

  res.json({ logs, total: logs.length })
})
