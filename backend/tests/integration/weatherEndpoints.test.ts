// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import app from '../../src/app'
import prisma from '../../src/lib/prisma'
import { fetchCurrentWeather, fetchHourlyForecast, WeatherProviderError } from '../../src/modules/weather/providers/openMeteo.client'
import { rawCurrentResponse, rawHourlyResponse, openMeteoDataSource } from '../helpers/fixtures'

const prismaMock = vi.mocked(prisma)

describe('GET /api/v1/health', () => {
  it('returns ok status with service identity', async () => {
    const res = await request(app).get('/api/v1/health')
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('ok')
    expect(res.body.service).toBe('navigate-ai-backend')
    expect(new Date(res.body.timestamp).getTime()).not.toBeNaN()
  })
})

describe('GET /api/v1/weather/live — provider-backed endpoint', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchHourlyForecast).mockResolvedValue(rawHourlyResponse)
  })

  it('returns live provider weather for valid coordinates', async () => {
    const res = await request(app).get('/api/v1/weather/live?latitude=13.0827&longitude=80.2707')
    expect(res.status).toBe(200)
    expect(res.body.data.source).toBe('open-meteo')
    expect(res.body.data.dataType).toBe('provider_weather_response')
    expect(res.body.data.coordinates).toEqual({ latitude: 13.0827, longitude: 80.2707 })
    expect(res.body.data.hourly).toHaveLength(3)
    expect(res.body.meta.dataType).toBe('LIVE_PROVIDER_WEATHER')
    expect(res.body.provenance.provider).toBe('Open-Meteo')
    expect(res.body.provenance.dataClassification).toBe('LIVE_OR_PROVIDER_RESPONSE')
  })

  it('honors the timezone query parameter', async () => {
    const res = await request(app).get('/api/v1/weather/live?latitude=13.0&longitude=80.0&timezone=Asia/Kolkata')
    expect(res.status).toBe(200)
    expect(res.body.data.timezone).toBe('Asia/Kolkata')
  })

  it('rejects missing coordinates with INVALID_COORDINATES', async () => {
    const res = await request(app).get('/api/v1/weather/live')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_COORDINATES')
  })

  it('rejects out-of-range coordinates', async () => {
    const res = await request(app).get('/api/v1/weather/live?latitude=95&longitude=20')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_COORDINATES')
  })

  it('resolves port coordinates via portId', async () => {
    prismaMock.port.findUnique.mockResolvedValue({ id: 'port-in-chennai', latitude: 13.0827, longitude: 80.2707 } as any)
    const res = await request(app).get('/api/v1/weather/live?portId=port-in-chennai')
    expect(res.status).toBe(200)
    expect(res.body.data.coordinates).toEqual({ latitude: 13.0827, longitude: 80.2707 })
  })

  it('returns 404 for unknown portId', async () => {
    prismaMock.port.findUnique.mockResolvedValue(null)
    const res = await request(app).get('/api/v1/weather/live?portId=missing')
    expect(res.status).toBe(404)
    expect(res.body.error.code).toBe('NOT_FOUND')
  })

  it('returns PORT_COORDINATES_UNAVAILABLE when port lacks coordinates', async () => {
    prismaMock.port.findUnique.mockResolvedValue({ id: 'p', latitude: null, longitude: null } as any)
    const res = await request(app).get('/api/v1/weather/live?portId=p')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('PORT_COORDINATES_UNAVAILABLE')
  })

  it('maps provider failure to controlled JSON error', async () => {
    vi.mocked(fetchHourlyForecast).mockRejectedValue(
      new WeatherProviderError('WEATHER_PROVIDER_UNAVAILABLE', 'provider down', 502)
    )
    const res = await request(app).get('/api/v1/weather/live?latitude=13&longitude=80')
    expect(res.status).toBe(502)
    expect(res.body.error.code).toBe('WEATHER_PROVIDER_UNAVAILABLE')
    expect(res.body.error.message).toBe('provider down')
  })
})

describe('GET /api/v1/weather/current — provider-backed endpoint', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchCurrentWeather).mockResolvedValue(rawCurrentResponse)
    prismaMock.dataSource.findUnique.mockResolvedValue(openMeteoDataSource as any)
    prismaMock.weatherObservation.findFirst.mockResolvedValue(null)
    prismaMock.weatherObservation.create.mockResolvedValue({ id: 'obs-1' } as any)
  })

  it('returns current weather with provenance and persistence flag', async () => {
    const res = await request(app).get('/api/v1/weather/current?latitude=13.0827&longitude=80.2707')
    expect(res.status).toBe(200)
    expect(res.body.data.current.temperature2m).toBe(30.1)
    expect(res.body.data.current.observedAt).toBe('2026-09-03T10:00')
    expect(res.body.meta.dataType).toBe('CURRENT_WEATHER')
    expect(res.body.provenance.verificationStatus).toBe('NEEDS_OFFICIAL_VERIFICATION')
    expect(res.body.provenance.freshnessType).toBe('DYNAMIC')
    expect(res.body.persisted).toBeTruthy()
  })

  it('avoids duplicate writes when an observation exists', async () => {
    prismaMock.weatherObservation.findFirst.mockResolvedValue({ id: 'existing' } as any)
    const res = await request(app).get('/api/v1/weather/current?latitude=13&longitude=80')
    expect(res.status).toBe(200)
    expect(prismaMock.weatherObservation.create).not.toHaveBeenCalled()
  })

  it('rejects missing coordinates', async () => {
    const res = await request(app).get('/api/v1/weather/current')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_COORDINATES')
  })
})
