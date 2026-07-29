import { Router } from 'express'
import { runOptimizedPipeline, runOriginalPipeline } from '../lib/simulate'
import { logStore } from '../store'

export const pipelineRouter = Router()

pipelineRouter.post('/original', async (req, res) => {
  const query = typeof req.body?.query === 'string' ? req.body.query : ''
  if (!query.trim()) {
    return res.status(400).json({ error: 'A non-empty "query" field is required.' })
  }
  const result = await runOriginalPipeline(query)
  logStore.addFromRun(result)
  res.json(result)
})

pipelineRouter.post('/optimized', async (req, res) => {
  const query = typeof req.body?.query === 'string' ? req.body.query : ''
  if (!query.trim()) {
    return res.status(400).json({ error: 'A non-empty "query" field is required.' })
  }
  const result = await runOptimizedPipeline(query)
  logStore.addFromRun(result)
  res.json(result)
})
