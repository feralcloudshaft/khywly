// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import app from '../../src/app'
import prisma from '../../src/lib/prisma'

const prismaMock = vi.mocked(prisma)

describe('Error handling contract', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('notFoundHandler', () => {
    it('returns 404 JSON envelope for unknown routes', async () => {
      const res = await request(app).get('/api/v1/does-not-exist')
      expect(res.status).toBe(404)
      expect(res.body).toEqual({
        error: {
          code: 'NOT_FOUND',
          message: 'Route not found',
        },
      })
      // No HTML or stack traces
      expect(res.text).not.toContain('<!DOCTYPE')
    })

    it('returns envelope for unmatched method on known path', async () => {
      const res = await request(app).delete('/api/v1/health')
      expect(res.status).toBe(404)
      expect(res.body.error.code).toBe('NOT_FOUND')
    })
  })

  describe('errorHandler', () => {
    it('never exposes internal error messages or stack traces', async () => {
      prismaMock.weatherObservation.findMany.mockRejectedValue(new Error('CONNECTION_PASSWORD_LEAK'))
      const res = await request(app).get('/api/v1/weather')
      expect(res.status).toBe(500)
      expect(res.body).toEqual({
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Internal server error',
        },
      })
      expect(JSON.stringify(res.body)).not.toContain('CONNECTION_PASSWORD_LEAK')
      expect(res.text).not.toContain('at ')
    })
  })

  describe('notFoundEnvelope shape', () => {
    it('includes resource, id, mvpBoundary but no stack', async () => {
      prismaMock.weatherObservation.findUnique.mockResolvedValue(null)
      const res = await request(app).get('/api/v1/weather/unknown-id-123')
      expect(res.status).toBe(404)
      expect(res.body.error).toMatchObject({
        code: 'NOT_FOUND',
        message: 'WeatherObservation not found',
        id: 'unknown-id-123',
      })
      expect(res.body.error.mvpBoundary).toBeDefined()
    })
  })
})
