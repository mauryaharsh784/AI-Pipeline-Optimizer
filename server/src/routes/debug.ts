import { Router } from 'express'
import { runDebugScenario } from '../lib/debugScenarios'

export const debugRouter = Router()

debugRouter.post('/timeout', (_req, res) => res.json(runDebugScenario('timeout')))
debugRouter.post('/json', (_req, res) => res.json(runDebugScenario('json')))
debugRouter.post('/retrieval', (_req, res) => res.json(runDebugScenario('retrieval')))
debugRouter.post('/api', (_req, res) => res.json(runDebugScenario('api')))
debugRouter.post('/ratelimit', (_req, res) => res.json(runDebugScenario('ratelimit')))
