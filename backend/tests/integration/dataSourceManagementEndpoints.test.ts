// free signals: https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import app from '../../src/app'
import prisma from '../../src/lib/prisma'

describe('DataSource Management API', () => {
  beforeEach(() => {
    // Set up default mock behaviors - these are set in the setup file mockModules.ts
    // but we re-initialize here for each test suite
    ;(prisma.dataSource.findMany as any).mockResolvedValue([])
    ;(prisma.dataSource.count as any).mockResolvedValue(0)
    ;(prisma.dataSource.findUnique as any).mockResolvedValue(null)
    ;(prisma.dataSource.create as any).mockResolvedValue(null)
    ;(prisma.dataSource.update as any).mockResolvedValue(null)
  })

  describe('GET /api/v1/data-sources', () => {
    it('returns 200 with empty data when no data sources exist', async () => {
      const res = await request(app).get('/api/v1/data-sources')

      expect(res.status).toBe(200)
      expect(res.body.data).toEqual([])
      expect(res.body.meta.domain).toBe('data-source')
      expect(res.body.meta.count).toBe(0)
    })

    it('returns data and count when data sources exist', async () => {
      ;(prisma.dataSource.findMany as any).mockResolvedValueOnce([{ id: 'ds-1', name: 'Open-Meteo' } as any])
      ;(prisma.dataSource.count as any).mockResolvedValueOnce(1)

      const res = await request(app).get('/api/v1/data-sources')

      expect(res.status).toBe(200)
      expect(res.body.data).toHaveLength(1)
      expect(res.body.data[0].name).toBe('Open-Meteo')
      expect(res.body.meta.count).toBe(1)
    })
  })

  describe('POST /api/v1/data-sources', () => {
    it('returns 201 with created data source', async () => {
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce(null)
      ;(prisma.dataSource.create as any).mockResolvedValueOnce({ id: 'ds-1', name: 'Open-Meteo' } as any)

      const res = await request(app)
        .post('/api/v1/data-sources')
        .send({ name: 'Open-Meteo', organization: 'Open-Meteo', website: 'https://open-meteo.com' })

      expect(res.status).toBe(201)
      expect(res.body.data.name).toBe('Open-Meteo')
      expect(res.body.data.id).toBe('ds-1')
      expect(res.body.meta.domain).toBe('data-source')
    })

    it('returns 400 for invalid input (missing name)', async () => {
      const res = await request(app).post('/api/v1/data-sources').send({})

      expect(res.status).toBe(400)
      expect(res.body.error.code).toBe('VALIDATION_ERROR')
    })

    it('returns 409 for duplicate name', async () => {
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce({ id: 'ds-1' } as any)

      const res = await request(app)
        .post('/api/v1/data-sources')
        .send({ name: 'Open-Meteo', organization: 'Open-Meteo' })

      expect(res.status).toBe(409)
      expect(res.body.error.code).toBe('CONFLICT')
    })

    it('returns 400 for invalid accessType', async () => {
      const res = await request(app)
        .post('/api/v1/data-sources')
        .send({ name: 'Test', accessType: 'INVALID' })

      expect(res.status).toBe(400)
      expect(res.body.error.code).toBe('VALIDATION_ERROR')
    })
  })

  describe('PATCH /api/v1/data-sources/:id', () => {
    it('returns 200 with updated data source', async () => {
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce({ id: 'ds-1', name: 'Open-Meteo' } as any)
      ;(prisma.dataSource.update as any).mockResolvedValueOnce({ id: 'ds-1', name: 'Open-Meteo-V2' } as any)

      const res = await request(app)
        .patch('/api/v1/data-sources/ds-1')
        .send({ name: 'Open-Meteo-V2' })

      expect(res.status).toBe(200)
      expect(res.body.data.name).toBe('Open-Meteo-V2')
    })

    it('returns 404 for non-existent ID', async () => {
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce(null)

      const res = await request(app).patch('/api/v1/data-sources/nonexistent').send({ name: 'X' })

      expect(res.status).toBe(404)
      expect(res.body.error.code).toBe('NOT_FOUND')
    })

    it('returns 400 for invalid input', async () => {
      const res = await request(app).patch('/api/v1/data-sources/ds-1').send({ invalidField: 'x' })

      expect(res.status).toBe(400)
      expect(res.body.error.code).toBe('VALIDATION_ERROR')
    })

    it('returns 409 for duplicate name on update', async () => {
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce({ id: 'ds-1', name: 'Open-Meteo' } as any)
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce({ id: 'ds-2' } as any)

      const res = await request(app)
        .patch('/api/v1/data-sources/ds-1')
        .send({ name: 'Other' })

      expect(res.status).toBe(409)
      expect(res.body.error.code).toBe('CONFLICT')
    })
  })

  describe('Security — sensitive fields never exposed', () => {
    it('does not expose credentials in create response', async () => {
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce(null)
      ;(prisma.dataSource.create as any).mockResolvedValueOnce({
        id: 'ds-1',
        name: 'Open-Meteo',
        organization: 'Open-Meteo',
        website: 'https://open-meteo.com/',
      } as any)

      const res = await request(app)
        .post('/api/v1/data-sources')
        .send({ name: 'Open-Meteo', organization: 'Open-Meteo' })

      expect(res.status).toBe(201)
      expect(res.body.data).not.toHaveProperty('apiKey')
      expect(res.body.data).not.toHaveProperty('secret')
      expect(res.body.data).not.toHaveProperty('token')
      expect(res.body.data).not.toHaveProperty('password')
    })

    it('does not expose credentials in update response', async () => {
      ;(prisma.dataSource.findUnique as any).mockResolvedValueOnce({ id: 'ds-1', name: 'Open-Meteo' } as any)
      ;(prisma.dataSource.update as any).mockResolvedValueOnce({
        id: 'ds-1',
        name: 'Open-Meteo',
        organization: 'Open-Meteo',
        website: 'https://open-meteo.com/',
      } as any)

      const res = await request(app)
        .patch('/api/v1/data-sources/ds-1')
        .send({ name: 'Open-Meteo' })

      expect(res.status).toBe(200)
      expect(res.body.data).not.toHaveProperty('apiKey')
      expect(res.body.data).not.toHaveProperty('secret')
      expect(res.body.data).not.toHaveProperty('token')
      expect(res.body.data).not.toHaveProperty('password')
    })
  })

  describe('GET /api/v1/data-sources/:id/usage', () => {
    beforeEach(() => {
      ;(prisma.port.count as any).mockResolvedValue(0)
      ;(prisma.cargo.count as any).mockResolvedValue(0)
      ;(prisma.vesselType.count as any).mockResolvedValue(0)
      ;(prisma.route.count as any).mockResolvedValue(0)
      ;(prisma.individualVessel.count as any).mockResolvedValue(0)
      ;(prisma.commodityMarketData.count as any).mockResolvedValue(0)
      ;(prisma.freightData.count as any).mockResolvedValue(0)
      ;(prisma.weatherObservation.count as any).mockResolvedValue(0)
      ;(prisma.weatherForecastSnapshot.count as any).mockResolvedValue(0)
      ;(prisma.portCongestionObservation.count as any).mockResolvedValue(0)
    })

    it('returns 404 for non-existent data source', async () => {
      ;(prisma.dataSource.count as any).mockResolvedValue(0)

      const res = await request(app).get('/api/v1/data-sources/nonexistent/usage')

      expect(res.status).toBe(404)
      expect(res.body.error.code).toBe('NOT_FOUND')
    })

    it('returns 200 with empty domains for unused data source', async () => {
      ;(prisma.dataSource.count as any).mockResolvedValue(1)

      const res = await request(app).get('/api/v1/data-sources/ds-1/usage')

      expect(res.status).toBe(200)
      expect(res.body.data.dataSourceId).toBe('ds-1')
      expect(res.body.data.domains).toEqual([])
      expect(res.body.data.totalRecords).toBe(0)
      expect(res.body.data.isInUse).toBe(false)
    })

    it('returns 200 with domains when data source is in use', async () => {
      ;(prisma.dataSource.count as any).mockResolvedValue(1)
      ;(prisma.port.count as any).mockResolvedValue(5)
      ;(prisma.cargo.count as any).mockResolvedValue(3)

      const res = await request(app).get('/api/v1/data-sources/ds-1/usage')

      expect(res.status).toBe(200)
      expect(res.body.data.dataSourceId).toBe('ds-1')
      expect(res.body.data.domains).toHaveLength(2)
      expect(res.body.data.totalRecords).toBe(8)
      expect(res.body.data.isInUse).toBe(true)
    })
  })

  describe('DELETE /api/v1/data-sources/:id', () => {
    beforeEach(() => {
      vi.clearAllMocks()
      ;(prisma.port.count as any).mockResolvedValue(0)
      ;(prisma.cargo.count as any).mockResolvedValue(0)
      ;(prisma.vesselType.count as any).mockResolvedValue(0)
      ;(prisma.route.count as any).mockResolvedValue(0)
      ;(prisma.individualVessel.count as any).mockResolvedValue(0)
      ;(prisma.commodityMarketData.count as any).mockResolvedValue(0)
      ;(prisma.freightData.count as any).mockResolvedValue(0)
      ;(prisma.weatherObservation.count as any).mockResolvedValue(0)
      ;(prisma.weatherForecastSnapshot.count as any).mockResolvedValue(0)
      ;(prisma.portCongestionObservation.count as any).mockResolvedValue(0)
    })

    it('returns 404 for non-existent data source', async () => {
      ;(prisma.dataSource.count as any).mockResolvedValue(0)

      const res = await request(app).delete('/api/v1/data-sources/nonexistent')

      expect(res.status).toBe(404)
      expect(res.body.error.code).toBe('NOT_FOUND')
    })

    it('returns 204 when deleting unused data source', async () => {
      ;(prisma.dataSource.count as any).mockResolvedValue(1)
      ;(prisma.dataSource.findUnique as any).mockResolvedValue({ id: 'ds-1', name: 'Test' })
      ;(prisma.dataSource.delete as any).mockResolvedValue({ id: 'ds-1', name: 'Test' })

      const res = await request(app).delete('/api/v1/data-sources/ds-1')

      expect(res.status).toBe(204)
      expect(prisma.dataSource.delete).toHaveBeenCalled()
    })

    it('returns 409 when data source is in use', async () => {
      ;(prisma.dataSource.count as any).mockImplementation(() => Promise.resolve(1))
      ;(prisma.port.count as any).mockImplementation(() => Promise.resolve(5))

      const res = await request(app).delete('/api/v1/data-sources/ds-1')

      expect(res.status).toBe(409)
      expect(res.body.error.code).toBe('DATA_SOURCE_IN_USE')
      expect(prisma.dataSource.delete).not.toHaveBeenCalled()
    })
  })
})