// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { dataSourceUsageService } from '../../src/modules/data-sources/dataSourceUsage.service'
import prisma from '../../src/lib/prisma'

const prismaMock = vi.mocked(prisma)

describe('DataSource Usage Service — unit', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getUsageSummary', () => {
    it('returns empty domains for unused data source', async () => {
      prismaMock.dataSource.count.mockResolvedValue(1)
      prismaMock.port.count.mockResolvedValue(0)
      prismaMock.cargo.count.mockResolvedValue(0)
      prismaMock.vesselType.count.mockResolvedValue(0)
      prismaMock.route.count.mockResolvedValue(0)
      prismaMock.individualVessel.count.mockResolvedValue(0)
      prismaMock.commodityMarketData.count.mockResolvedValue(0)
      prismaMock.freightData.count.mockResolvedValue(0)
      prismaMock.weatherObservation.count.mockResolvedValue(0)
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)
      prismaMock.portCongestionObservation.count.mockResolvedValue(0)

      const result = await dataSourceUsageService.getUsageSummary('ds-123')

      expect(result.dataSourceId).toBe('ds-123')
      expect(result.domains).toEqual([])
      expect(result.totalRecords).toBe(0)
      expect(result.isInUse).toBe(false)
    })

    it('returns single domain with records', async () => {
      prismaMock.dataSource.count.mockResolvedValue(1)
      prismaMock.port.count.mockResolvedValue(5)
      prismaMock.cargo.count.mockResolvedValue(0)
      prismaMock.vesselType.count.mockResolvedValue(0)
      prismaMock.route.count.mockResolvedValue(0)
      prismaMock.individualVessel.count.mockResolvedValue(0)
      prismaMock.commodityMarketData.count.mockResolvedValue(0)
      prismaMock.freightData.count.mockResolvedValue(0)
      prismaMock.weatherObservation.count.mockResolvedValue(0)
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)
      prismaMock.portCongestionObservation.count.mockResolvedValue(0)

      const result = await dataSourceUsageService.getUsageSummary('ds-123')

      expect(result.domains).toHaveLength(1)
      expect(result.domains[0]).toEqual({ domain: 'PORT', model: 'Port', recordCount: 5 })
      expect(result.totalRecords).toBe(5)
      expect(result.isInUse).toBe(true)
    })

    it('returns multiple domains with records', async () => {
      prismaMock.dataSource.count.mockResolvedValue(1)
      prismaMock.port.count.mockResolvedValue(3)
      prismaMock.cargo.count.mockResolvedValue(2)
      prismaMock.vesselType.count.mockResolvedValue(0)
      prismaMock.route.count.mockResolvedValue(1)
      prismaMock.individualVessel.count.mockResolvedValue(0)
      prismaMock.commodityMarketData.count.mockResolvedValue(4)
      prismaMock.freightData.count.mockResolvedValue(0)
      prismaMock.weatherObservation.count.mockResolvedValue(0)
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)
      prismaMock.portCongestionObservation.count.mockResolvedValue(0)

      const result = await dataSourceUsageService.getUsageSummary('ds-123')

      expect(result.domains).toHaveLength(4)
      expect(result.totalRecords).toBe(10)
      expect(result.isInUse).toBe(true)
    })

    it('correctly calculates totalRecords from all domains', async () => {
      prismaMock.dataSource.count.mockResolvedValue(1)
      prismaMock.port.count.mockResolvedValue(1)
      prismaMock.cargo.count.mockResolvedValue(2)
      prismaMock.vesselType.count.mockResolvedValue(3)
      prismaMock.route.count.mockResolvedValue(4)
      prismaMock.individualVessel.count.mockResolvedValue(5)
      prismaMock.commodityMarketData.count.mockResolvedValue(6)
      prismaMock.freightData.count.mockResolvedValue(7)
      prismaMock.weatherObservation.count.mockResolvedValue(8)
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(9)
      prismaMock.portCongestionObservation.count.mockResolvedValue(10)

      const result = await dataSourceUsageService.getUsageSummary('ds-123')

      expect(result.totalRecords).toBe(55)
      expect(result.isInUse).toBe(true)
    })

    it('filters out domains with zero records', async () => {
      prismaMock.dataSource.count.mockResolvedValue(1)
      prismaMock.port.count.mockResolvedValue(0)
      prismaMock.cargo.count.mockResolvedValue(0)
      prismaMock.vesselType.count.mockResolvedValue(0)
      prismaMock.route.count.mockResolvedValue(0)
      prismaMock.individualVessel.count.mockResolvedValue(0)
      prismaMock.commodityMarketData.count.mockResolvedValue(0)
      prismaMock.freightData.count.mockResolvedValue(0)
      prismaMock.weatherObservation.count.mockResolvedValue(0)
      prismaMock.weatherForecastSnapshot.count.mockResolvedValue(0)
      prismaMock.portCongestionObservation.count.mockResolvedValue(0)

      const result = await dataSourceUsageService.getUsageSummary('ds-123')

      expect(result.domains).toEqual([])
    })
  })

  describe('exists', () => {
    it('returns true when data source exists', async () => {
      prismaMock.dataSource.count.mockResolvedValue(1)

      const result = await dataSourceUsageService.exists('ds-123')

      expect(result).toBe(true)
    })

    it('returns false when data source does not exist', async () => {
      prismaMock.dataSource.count.mockResolvedValue(0)

      const result = await dataSourceUsageService.exists('nonexistent')

      expect(result).toBe(false)
    })
  })
})
