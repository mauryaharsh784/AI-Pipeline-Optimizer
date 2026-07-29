import express from 'express'
import cors from 'cors'
import { pipelineRouter } from './routes/pipeline'
import { analyticsRouter } from './routes/analytics'
import { logsRouter } from './routes/logs'
import { debugRouter } from './routes/debug'

export function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

  app.use('/api/pipeline', pipelineRouter)
  app.use('/api/analytics', analyticsRouter)
  app.use('/api/logs', logsRouter)
  app.use('/api/debug', debugRouter)

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' })
  })

  return app
}
