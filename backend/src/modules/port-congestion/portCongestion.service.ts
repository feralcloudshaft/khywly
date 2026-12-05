import prisma from '../../lib/prisma'
import { CongestionLevel, DataFreshnessType } from '@prisma/client'

export interface PortCongestionFilters {
  portId?: string
  congestionLevel?: CongestionLevel
  freshnessType?: DataFreshnessType
}

export const portCongestionService = {
  async list(filters: PortCongestionFilters) {
    const where: Record<string, unknown> = {}
    if (filters.portId) where.portId = filters.portId
    if (filters.congestionLevel) where.congestionLevel = filters.congestionLevel
    if (filters.freshnessType) where.freshnessType = filters.freshnessType

    const [data, count] = await Promise.all([
      prisma.portCongestionObservation.findMany({
        where,
        orderBy: { observedAt: 'desc' },
        include: { port: true, dataSource: true },
      }),
      prisma.portCongestionObservation.count({ where }),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.portCongestionObservation.findUnique({
      where: { id },
      include: { port: true, dataSource: true },
    })
  },
}
