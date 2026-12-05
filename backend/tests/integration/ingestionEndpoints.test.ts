import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import app from '../../src/app'
import prisma from '../../src/lib/prisma'
import { fetchHourlyForecast } from '../../src/modules/weather/providers/openMeteo.client'
import { rawHourlyResponse, openMeteoDataSource } from '../helpers/fixtures'

const prismaMock = vi.mocked(prisma)

describe('POST /api/v1/weather/ingest-forecast — controlled ingestion', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchHourlyForecast).mockResolvedValue(rawHourlyResponse)
  })

  it('returns 200 with persisted=false for PersistenceMode.NONE', async () => {
    const res = await request(app)
      .post('/api/v1/weather/ingest-forecast')
      .send({ latitude: 13.0827, longitude: 80.2707, persistenceMode: 'NONE' })

    expect(res.status).toBe(200)
    expect(res.body.data.provider).toBe('open-meteo')
    expect(res.body.data.persisted).toBe(false)
    expect(res.body.data.persistenceMode).toBe('NONE')
    expect(res.body.data.hourly).toHaveLength(3)
    expect(prismaMock.weatherForecastSnapshot.createMany).not.toHaveBeenCalled()
    expect(prismaMock.weatherObservation.create).not.toHaveBeenCalled()
  })

  it('defaults persistenceMode to NONE when omitted', async () => {
    const res = await request(app).post('/api/v1/weather/ingest-forecast').send({ latitude: 13.0827, longitude: 80.2707 })

    expect(res.status).toBe(200)
    expect(res.body.data.persistenceMode).toBe('NONE')
    expect(res.body.data.persisted).toBe(false)
  })

  it('rejects invalid persistenceMode with INVALID_PERSISTENCE_MODE', async () => {
    const res = await request(app)
      .post('/api/v1/weather/ingest-forecast')
      .send({ latitude: 13, longitude: 80, persistenceMode: 'AUTOMATIC' })

    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_PERSISTENCE_MODE')
  })

  it('rejects missing coordinates and portId', async () => {
    const res = await request(app).post('/api/v1/weather/ingest-forecast').send({ persistenceMode: 'NONE' })

    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('MISSING_COORDINATES')
  })

  it('rejects out-of-range coordinates', async () => {
    const res = await request(app)
      .post('/api/v1/weather/ingest-forecast')
      .send({ latitude: 91, longitude: 80, persistenceMode: 'NONE' })

    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_COORDINATES')
  })

  it('returns 201 with persisted=true when EXPLICIT persistence succeeds', async () => {
    prismaMock.dataSource.findUnique.mockResolvedValue(openMeteoDataSource as any)
    prismaMock.weatherForecastSnapshot.createMany.mockResolvedValue({ count: 3 })

    const res = await request(app)
      .post('/api/v1/weather/ingest-forecast')
      .send({ latitude: 13.0827, longitude: 80.2707, persistenceMode: 'EXPLICIT' })

    expect(res.status).toBe(201)
    expect(res.body.data.persisted).toBe(true)
    expect(res.body.data.snapshotCount).toBe(3)
    expect(res.body.data.persistenceMode).toBe('EXPLICIT')
    expect(prismaMock.weatherForecastSnapshot.createMany).toHaveBeenCalledTimes(1)
    expect(prismaMock.weatherObservation.create).not.toHaveBeenCalled()
  })

  it('returns 200 with persisted=false when EXPLICIT has no DataSource', async () => {
    prismaMock.dataSource.findUnique.mockResolvedValue(null)

    const res = await request(app)
      .post('/api/v1/weather/ingest-forecast')
      .send({ latitude: 13.0827, longitude: 80.2707, persistenceMode: 'EXPLICIT' })

    expect(res.status).toBe(200)
    expect(res.body.data.persisted).toBe(false)
    expect(res.body.data.error).toContain('DataSource "Open-Meteo" not found')
    expect(prismaMock.weatherForecastSnapshot.createMany).not.toHaveBeenCalled()
  })

  it('returns 404 for unknown portId', async () => {
    prismaMock.port.findUnique.mockResolvedValue(null)
    const res = await request(app).post('/api/v1/weather/ingest-forecast').send({ portId: 'missing', persistenceMode: 'NONE' })

    expect(res.status).toBe(404)
    expect(res.body.error.code).toBe('NOT_FOUND')
  })
})
