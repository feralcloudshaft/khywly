import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import app from '../../src/app'
import prisma from '../../src/lib/prisma'

const prismaMock = vi.mocked(prisma)

const DOMAIN_ROUTES: Array<{ path: string; domain: string; model: keyof typeof prismaMock }> = [
  { path: '/api/v1/ports', domain: 'port', model: 'port' },
  { path: '/api/v1/cargo', domain: 'cargo', model: 'cargo' },
  { path: '/api/v1/vessel-types', domain: 'vessel-type', model: 'vesselType' },
  { path: '/api/v1/routes', domain: 'route', model: 'route' },
  { path: '/api/v1/data-sources', domain: 'data-source', model: 'dataSource' },
  { path: '/api/v1/individual-vessels', domain: 'individual-vessel', model: 'individualVessel' },
  { path: '/api/v1/commodity-market-data', domain: 'commodity-market-data', model: 'commodityMarketData' },
  { path: '/api/v1/freight-data', domain: 'freight-data', model: 'freightData' },
  { path: '/api/v1/port-congestion', domain: 'port-congestion', model: 'portCongestionObservation' },
  { path: '/api/v1/weather', domain: 'weather', model: 'weatherObservation' },
]

describe('Core domain READ APIs', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe.each(DOMAIN_ROUTES)('$path', ({ path, domain, model }) => {
    it('returns 200 with empty data and correct meta domain', async () => {
      const res = await request(app).get(path)
      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
      expect(res.body.meta.domain).toBe(domain)
      expect(res.body.meta.count).toBe(0)
      expect(res.body.confidence).toBeDefined()
      expect(res.body.limitations).toBeInstanceOf(Array)
      expect(prismaMock[model].findMany).toHaveBeenCalled()
      expect(prismaMock[model].count).toHaveBeenCalled()
    })
  })

  describe('getById across domains', () => {
    it.each([
      ['/api/v1/ports/missing', 'Port'],
      ['/api/v1/cargo/missing', 'Cargo'],
      ['/api/v1/vessel-types/missing', 'VesselType'],
      ['/api/v1/routes/missing', 'Route'],
      ['/api/v1/data-sources/missing', 'DataSource'],
      ['/api/v1/individual-vessels/missing', 'IndividualVessel'],
      ['/api/v1/commodity-market-data/missing', 'CommodityMarketData'],
      ['/api/v1/freight-data/missing', 'FreightData'],
      ['/api/v1/port-congestion/missing', 'PortCongestionObservation'],
      ['/api/v1/weather/missing', 'WeatherObservation'],
    ])('returns NOT_FOUND envelope for %s', async (path, resource) => {
      const res = await request(app).get(path)
      expect(res.status).toBe(404)
      expect(res.body.error.code).toBe('NOT_FOUND')
      expect(res.body.error.mvpBoundary).toBeDefined()
    })
  })
})

describe('Filter validation across domains', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('rejects invalid freshnessType on /api/v1/weather', async () => {
    const res = await request(app).get('/api/v1/weather?freshnessType=BAD')
    expect(res.status).toBe(400)
    expect(res.body.error).toMatchObject({
      code: 'INVALID_FILTER',
      field: 'freshnessType',
      expected: 'STATIC, HISTORICAL, PERIODIC, DYNAMIC',
    })
  })

  it('rejects invalid freshnessType on /api/v1/port-congestion', async () => {
    const res = await request(app).get('/api/v1/port-congestion?freshnessType=BAD')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_FILTER')
  })

  it('rejects invalid congestionLevel on /api/v1/port-congestion', async () => {
    const res = await request(app).get('/api/v1/port-congestion?congestionLevel=CRITICAL')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_FILTER')
    expect(res.body.error.expected).toContain('LOW, MODERATE, HIGH, UNKNOWN')
  })

  it('rejects invalid verificationStatus on /api/v1/commodity-market-data', async () => {
    const res = await request(app).get('/api/v1/commodity-market-data?verificationStatus=FAKE')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_FILTER')
    expect(res.body.error.field).toBe('verificationStatus')
  })

  it('rejects invalid freshnessType on /api/v1/commodity-market-data', async () => {
    const res = await request(app).get('/api/v1/commodity-market-data?freshnessType=BAD')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_FILTER')
  })

  it('rejects invalid verificationStatus on /api/v1/individual-vessels', async () => {
    const res = await request(app).get('/api/v1/individual-vessels?verificationStatus=FAKE')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_FILTER')
  })

  it('rejects invalid freshnessType on /api/v1/freight-data', async () => {
    const res = await request(app).get('/api/v1/freight-data?freshnessType=BAD')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_FILTER')
  })

  it('rejects invalid vesselClass on /api/v1/freight-data', async () => {
    const res = await request(app).get('/api/v1/freight-data?vesselClass=GIGANTIC')
    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('INVALID_FILTER')
    expect(res.body.error.field).toBe('vesselClass')
  })

  it('passes valid filters through to the service', async () => {
    const res = await request(app).get('/api/v1/weather?freshnessType=DYNAMIC')
    expect(res.status).toBe(200)
    const [args] = prismaMock.weatherObservation.findMany.mock.calls[0] as any[]
    expect(args.where.freshnessType).toBe('DYNAMIC')
  })

  it('passes valid congestionLevel through to the service', async () => {
    const res = await request(app).get('/api/v1/port-congestion?congestionLevel=HIGH')
    expect(res.status).toBe(200)
    const [args] = prismaMock.portCongestionObservation.findMany.mock.calls[0] as any[]
    expect(args.where.congestionLevel).toBe('HIGH')
  })
})

describe('Forecast ≠ Observation invariant — API level', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('forecast-snapshots and weather lists never mix records', async () => {
    prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([])
    prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)
    prismaMock.weatherObservation.findMany.mockResolvedValue([])
    prismaMock.weatherObservation.count.mockResolvedValue(0)

    const snap = await request(app).get('/api/v1/weather/forecast-snapshots')
    const obs = await request(app).get('/api/v1/weather')

    expect(snap.status).toBe(200)
    expect(obs.status).toBe(200)
    expect(snap.body.meta.mvpBoundary).toContain('not an observed weather record')
    expect(obs.body.meta.mvpBoundary).toContain('Historical Weather ≠ Live Weather')
    expect(obs.body.meta.mvpBoundary).toContain('Weather Observation ≠ Weather Forecast')
  })
})
