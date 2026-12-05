import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import app from '../../src/app'
import prisma from '../../src/lib/prisma'
import { forecastSnapshotRecord } from '../helpers/fixtures'

const prismaMock = vi.mocked(prisma)

describe('GET /api/v1/weather/forecast-snapshots — retrieval endpoints', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('list', () => {
    it('returns empty data[] with count 0 when nothing persisted', async () => {
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([])
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)

      const res = await request(app).get('/api/v1/weather/forecast-snapshots')

      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
      expect(res.body.meta.count).toBe(0)
      expect(res.body.meta.domain).toBe('weather')
      expect(res.body.meta.mvpBoundary).toContain('Forecast')
    })

    it('returns persisted snapshots with counts', async () => {
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([forecastSnapshotRecord])
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(1)

      const res = await request(app).get('/api/v1/weather/forecast-snapshots')

      expect(res.status).toBe(200)
      expect(res.body.data).toHaveLength(1)
      expect(res.body.data[0].id).toBe('snap-1')
      expect(res.body.data[0].freshnessType).toBe('DYNAMIC')
      expect(res.body.meta.count).toBe(1)
      expect(res.body.provenance).toEqual([])
      expect(res.body.confidence.overall).toContain('Contextual')
    })

    it('supports portId filter', async () => {
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([])
      const res = await request(app).get('/api/v1/weather/forecast-snapshots?portId=port-in-chennai')
      expect(res.status).toBe(200)
      const [args] = prismaMock.weatherForecastSnapshot.findMany.mock.calls[0] as any[]
      expect(args.where.portId).toBe('port-in-chennai')
    })

    it('rejects invalid from date with INVALID_FILTER', async () => {
      const res = await request(app).get('/api/v1/weather/forecast-snapshots?from=garbage')
      expect(res.status).toBe(400)
      expect(res.body.error.code).toBe('INVALID_FILTER')
      expect(res.body.error.field).toBe('from')
    })
  })

  describe('getById', () => {
    it('returns the snapshot when found', async () => {
      prismaMock.weatherForecastSnapshot.findUnique.mockResolvedValue(forecastSnapshotRecord)
      const res = await request(app).get('/api/v1/weather/forecast-snapshots/snap-1')
      expect(res.status).toBe(200)
      expect(res.body.data.id).toBe('snap-1')
      expect(res.body.meta.count).toBe(1)
    })

    it('returns NOT_FOUND envelope for missing snapshot', async () => {
      prismaMock.weatherForecastSnapshot.findUnique.mockResolvedValue(null)
      const res = await request(app).get('/api/v1/weather/forecast-snapshots/missing')
      expect(res.status).toBe(404)
      expect(res.body.error.code).toBe('NOT_FOUND')
      expect(res.body.error.id).toBe('missing')
    })
  })

  describe('getLatest', () => {
    it('returns latest snapshot set ordered by forecastFor', async () => {
      prismaMock.weatherForecastSnapshot.findFirst.mockResolvedValue({ fetchedAt: new Date('2026-09-03T09:00:00Z') })
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([forecastSnapshotRecord])

      const res = await request(app).get('/api/v1/weather/forecast/latest')

      expect(res.status).toBe(200)
      expect(res.body.data).toHaveLength(1)
      expect(res.body.meta.count).toBe(1)
      expect(res.body.meta.mvpBoundary).toContain('Latest is determined by most recent fetchedAt')
    })

    it('returns empty result when no snapshots exist', async () => {
      prismaMock.weatherForecastSnapshot.findFirst.mockResolvedValue(null)
      const res = await request(app).get('/api/v1/weather/forecast/latest')
      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
      expect(res.body.meta.count).toBe(0)
    })
  })
})
