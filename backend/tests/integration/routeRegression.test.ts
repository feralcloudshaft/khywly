// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import app from '../../src/app'
import prisma from '../../src/lib/prisma'
import { fetchCurrentWeather, fetchHourlyForecast } from '../../src/modules/weather/providers/openMeteo.client'
import { rawHourlyResponse, rawCurrentResponse } from '../helpers/fixtures'

const prismaMock = vi.mocked(prisma)

// These tests prove that static route paths are NOT captured by the
// parameterized GET /:id route (Express ordering regression guard).
describe('Route ordering regression — static routes before /:id', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchHourlyForecast).mockResolvedValue(rawHourlyResponse)
    vi.mocked(fetchCurrentWeather).mockResolvedValue(rawCurrentResponse)
  })

  it('GET /api/v1/weather/live hits the live handler (400 INVALID_COORDINATES, not 404)', async () => {
    const res = await request(app).get('/api/v1/weather/live')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_COORDINATES')
    expect(res.body.error.code).not.toBe('NOT_FOUND')
  })

  it('GET /api/v1/weather/forecast-snapshots hits the list handler (200, not 404)', async () => {
    prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([])
    prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)
    const res = await request(app).get('/api/v1/weather/forecast-snapshots')
    expect(res.status).toBe(200)
    expect(res.body.meta.domain).toBe('weather')
    expect(res.body.error).toBeUndefined()
  })

  it('GET /api/v1/weather/forecast/latest hits the latest handler (200, not 404)', async () => {
    prismaMock.weatherForecastSnapshot.findFirst.mockResolvedValue(null)
    const res = await request(app).get('/api/v1/weather/forecast/latest')
    expect(res.status).toBe(200)
    expect(res.body.data).toEqual([])
  })

  it('POST /api/v1/weather/ingest-forecast is not treated as a GET /:id', async () => {
    const res = await request(app)
      .post('/api/v1/weather/ingest-forecast')
      .send({ latitude: 13, longitude: 80, persistenceMode: 'NONE' })
    expect(res.status).toBe(200)
    expect(res.body.data.persisted).toBe(false)
  })

  it('GET /api/v1/weather/current stays on the current handler (400 without params)', async () => {
    const res = await request(app).get('/api/v1/weather/current')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_COORDINATES')
  })

  it('GET /api/v1/weather/current/port/:portId resolves port context, not snapshot id', async () => {
    prismaMock.port.findUnique.mockResolvedValue(null)
    const res = await request(app).get('/api/v1/weather/current/port/missing')
    expect(res.status).toBe(404)
    expect(res.body.error.code).toBe('NOT_FOUND')
    expect(res.body.error.message).toBe('Port not found')
    expect(res.body.error.id).toBe('missing')
  })

  it('GET /api/v1/weather/:id still resolves for real observation ids', async () => {
    prismaMock.weatherObservation.findUnique.mockResolvedValue(null)
    const res = await request(app).get('/api/v1/weather/obs-123')
    expect(res.status).toBe(404)
    expect(res.body.error.message).toBe('WeatherObservation not found')
    expect(res.body.error.id).toBe('obs-123')
  })

  it('unknown /api/v1/weather/{anything-else} never returns a route-level 500', async () => {
    const res = await request(app).get('/api/v1/weather/anything')
    expect([200, 404]).toContain(res.status)
  })
})
