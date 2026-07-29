import { Router } from 'express'
import { buildAnalyticsSummary } from '../lib/analytics'

export const analyticsRouter = Router()

analyticsRouter.get('/', (_req, res) => {
  res.json(buildAnalyticsSummary())
})
