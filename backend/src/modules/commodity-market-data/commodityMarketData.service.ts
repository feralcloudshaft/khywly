// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import prisma from '../../lib/prisma'
import { VerificationStatus, DataFreshnessType } from '@prisma/client'

export interface CommodityMarketDataFilters {
  cargoId?: string
  verificationStatus?: VerificationStatus
  freshnessType?: DataFreshnessType
}

export const commodityMarketDataService = {
  async list(filters: CommodityMarketDataFilters) {
    const where: Record<string, unknown> = {}
    if (filters.cargoId) where.cargoId = filters.cargoId
    if (filters.verificationStatus) where.verificationStatus = filters.verificationStatus
    if (filters.freshnessType) where.freshnessType = filters.freshnessType

    const [data, count] = await Promise.all([
      prisma.commodityMarketData.findMany({
        where,
        orderBy: { observedAt: 'desc' },
        include: { cargo: true, dataSource: true },
      }),
      prisma.commodityMarketData.count({ where }),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.commodityMarketData.findUnique({
      where: { id },
      include: { cargo: true, dataSource: true },
    })
  },
}
