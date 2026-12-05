import prisma from '../../lib/prisma'
import { VesselClass, DataFreshnessType } from '@prisma/client'

export interface FreightDataFilters {
  cargoId?: string
  originPortId?: string
  destinationPortId?: string
  routeId?: string
  vesselClass?: VesselClass
  freshnessType?: DataFreshnessType
}

export const freightDataService = {
  async list(filters: FreightDataFilters) {
    const where: Record<string, unknown> = {}
    if (filters.cargoId) where.cargoId = filters.cargoId
    if (filters.originPortId) where.originPortId = filters.originPortId
    if (filters.destinationPortId) where.destinationPortId = filters.destinationPortId
    if (filters.routeId) where.routeId = filters.routeId
    if (filters.vesselClass) where.vesselClass = filters.vesselClass
    if (filters.freshnessType) where.freshnessType = filters.freshnessType

    const [data, count] = await Promise.all([
      prisma.freightData.findMany({
        where,
        orderBy: { observedAt: 'desc' },
        include: {
          cargo: true,
          originPort: true,
          destinationPort: true,
          route: true,
          dataSource: true,
        },
      }),
      prisma.freightData.count({ where }),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.freightData.findUnique({
      where: { id },
      include: {
        cargo: true,
        originPort: true,
        destinationPort: true,
        route: true,
        dataSource: true,
      },
    })
  },
}
