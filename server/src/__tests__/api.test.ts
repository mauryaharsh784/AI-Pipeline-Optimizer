import request from 'supertest'
import { createApp } from '../app'

const app = createApp()

describe('GET /api/health', () => {
  it('returns ok status', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ status: 'ok' })
  })
})

describe('POST /api/pipeline/original', () => {
  it('rejects an empty query', async () => {
    const res = await request(app).post('/api/pipeline/original').send({ query: '' })
    expect(res.status).toBe(400)
  })

  it('returns a full pipeline run with 5 steps', async () => {
    const res = await request(app)
      .post('/api/pipeline/original')
      .send({ query: 'Who is the CEO of Google?' })
    expect(res.status).toBe(200)
    expect(res.body.mode).toBe('original')
    expect(res.body.steps).toHaveLength(5)
    expect(res.body.inputTokens).toBeGreaterThan(50000)
    expect(res.body.estimatedCostUsd).toBeGreaterThan(0)
  })
})

describe('POST /api/pipeline/optimized', () => {
  it('uses meaningfully fewer input tokens than the original pipeline', async () => {
    const optimized = await request(app)
      .post('/api/pipeline/optimized')
      .send({ query: 'Summarize the Q3 report' })
    const original = await request(app)
      .post('/api/pipeline/original')
      .send({ query: 'Summarize the Q3 report' })

    expect(optimized.body.inputTokens).toBeLessThan(original.body.inputTokens)
    expect(optimized.body.optimizations.length).toBeGreaterThanOrEqual(2)
  })
})

describe('GET /api/analytics', () => {
  it('returns chart-ready analytics data', async () => {
    const res = await request(app).get('/api/analytics')
    expect(res.status).toBe(200)
    expect(res.body.tokenUsage.length).toBeGreaterThan(0)
    expect(res.body.agentPerformance.length).toBe(5)
  })
})

describe('GET /api/logs', () => {
  it('returns seeded logs and supports filtering by status', async () => {
    const res = await request(app).get('/api/logs?status=error')
    expect(res.status).toBe(200)
    expect(res.body.logs.every((l: { status: string }) => l.status === 'error')).toBe(true)
  })
})

describe('POST /api/debug/:scenario', () => {
  it.each(['timeout', 'json', 'retrieval', 'api', 'ratelimit'])(
    'returns a debug trace for %s',
    async (scenario) => {
      const res = await request(app).post(`/api/debug/${scenario}`)
      expect(res.status).toBe(200)
      expect(res.body.scenario).toBe(scenario)
      expect(res.body.lines.length).toBeGreaterThan(0)
    }
  )

  it('flags the wrong-retrieval scenario as unrecovered with a root cause', async () => {
    const res = await request(app).post('/api/debug/retrieval')
    expect(res.body.recovered).toBe(false)
    expect(res.body.rootCause).toBeTruthy()
    expect(res.body.fix.length).toBeGreaterThan(0)
  })
})
