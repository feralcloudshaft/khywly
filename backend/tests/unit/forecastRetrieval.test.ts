// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach } from 'vitest'
import {
  weatherForecastRetrievalService,
  validateDateFilter,
  InvalidFilterError,
  SnapshotNotFoundError,
} from '../../src/modules/weather/weatherForecastRetrieval.service'
import prisma from '../../src/lib/prisma'
import { forecastSnapshotRecord } from '../helpers/fixtures'

const prismaMock = vi.mocked(prisma)

describe('validateDateFilter', () => {
  it('accepts undefined/null as no filter', () => {
    expect(validateDateFilter(undefined, 'from')).toBeNull()
    expect(validateDateFilter(null, 'from')).toBeNull()
  })

  it('accepts valid ISO-compatible dates', () => {
    expect(validateDateFilter('2026-09-01T00:00:00Z', 'from')).toBeNull()
    expect(validateDateFilter('2026-09-01', 'to')).toBeNull()
  })

  it('rejects non-dates', () => {
    expect(validateDateFilter('not-a-date', 'from')).toContain('must be a valid ISO-compatible date')
  })

  it('rejects empty strings', () => {
    expect(validateDateFilter('', 'from')).toContain('must be a valid ISO-compatible date')
  })

  it('rejects numeric types', () => {
    expect(validateDateFilter(12345, 'from')).toContain('must be a valid ISO-compatible date')
  })
})

describe('InvalidFilterError', () => {
  it('exposes field name and message', () => {
    const err = new InvalidFilterError('from', 'from must be a valid ISO-compatible date')
    expect(err.name).toBe('InvalidFilterError')
    expect(err.field).toBe('from')
    expect(err.message).toContain('ISO-compatible')
  })
})

describe('SnapshotNotFoundError', () => {
  it('carries the id context', () => {
    const err = new SnapshotNotFoundError('snap-999')
    expect(err.name).toBe('SnapshotNotFoundError')
    expect(err.message).toBe('Weather forecast snapshot not found')
  })
})

describe('weatherForecastRetrievalService — READ ONLY contract', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('list', () => {
    it('applies no filters when none provided', async () => {
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([forecastSnapshotRecord])
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(1)

      const result = await weatherForecastRetrievalService.list({})

      expect(prismaMock.weatherForecastSnapshot.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ orderBy: expect.any(Array) })
      )
      expect(result.count).toBe(1)
      expect(result.data).toHaveLength(1)
    })

    it('throws InvalidFilterError for invalid from date', async () => {
      await expect(weatherForecastRetrievalService.list({ from: 'garbage' })).rejects.toBeInstanceOf(InvalidFilterError)
    })

    it('throws InvalidFilterError when from > to', async () => {
      await expect(
        weatherForecastRetrievalService.list({ from: '2026-09-03T10:00:00Z', to: '2026-09-03T09:00:00Z' })
      ).rejects.toBeInstanceOf(InvalidFilterError)
    })

    it('passes from/to as gte/lte on forecastFor', async () => {
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([])
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)

      await weatherForecastRetrievalService.list({ from: '2026-09-01T00:00:00Z', to: '2026-09-05T00:00:00Z' })

      const [whereArg] = prismaMock.weatherForecastSnapshot.findMany.mock.calls[0] as any[]
      expect(whereArg.where.forecastFor.gte).toBeInstanceOf(Date)
      expect(whereArg.where.forecastFor.lte).toBeInstanceOf(Date)
    })

    it('never returns 404 for an empty list', async () => {
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([])
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)
      const result = await weatherForecastRetrievalService.list({})
      expect(result.data).toEqual([])
      expect(result.count).toBe(0)
    })
  })

  describe('getById', () => {
    it('returns the record when found', async () => {
      prismaMock.weatherForecastSnapshot.findUnique.mockResolvedValue(forecastSnapshotRecord)
      const found = await weatherForecastRetrievalService.getById('snap-1')
      expect(found).toBe(forecastSnapshotRecord)
    })

    it('returns null when missing', async () => {
      prismaMock.weatherForecastSnapshot.findUnique.mockResolvedValue(null)
      const found = await weatherForecastRetrievalService.getById('nope')
      expect(found).toBeNull()
    })
  })

  describe('getLatest', () => {
    it('returns empty result when no snapshots exist', async () => {
      prismaMock.weatherForecastSnapshot.findFirst.mockResolvedValue(null)
      const result = await weatherForecastRetrievalService.getLatest({})
      expect(result).toEqual({ data: [], count: 0 })
      expect(prismaMock.weatherForecastSnapshot.findMany).not.toHaveBeenCalled()
    })

    it('uses latest fetchedAt as the group key', async () => {
      prismaMock.weatherForecastSnapshot.findFirst.mockResolvedValue({ fetchedAt: new Date('2026-09-03T09:00:00Z') })
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([forecastSnapshotRecord])

      await weatherForecastRetrievalService.getLatest({})

      expect(prismaMock.weatherForecastSnapshot.findFirst).toHaveBeenCalledWith(
        expect.objectContaining({ orderBy: { fetchedAt: 'desc' } })
      )
      const [whereArg] = prismaMock.weatherForecastSnapshot.findMany.mock.calls[0] as any[]
      expect(whereArg.where.fetchedAt).toEqual(new Date('2026-09-03T09:00:00Z'))
    })

    it('orders the latest group by forecastFor ascending', async () => {
      prismaMock.weatherForecastSnapshot.findFirst.mockResolvedValue({ fetchedAt: new Date('2026-09-03T09:00:00Z') })
      prismaMock.weatherForecastSnapshot.findMany.mockResolvedValue([forecastSnapshotRecord, forecastSnapshotRecord])

      await weatherForecastRetrievalService.getLatest({})

      const [whereArg] = prismaMock.weatherForecastSnapshot.findMany.mock.calls[0] as any[]
      expect(whereArg.orderBy).toEqual({ forecastFor: 'asc' })
    })
  })
})
