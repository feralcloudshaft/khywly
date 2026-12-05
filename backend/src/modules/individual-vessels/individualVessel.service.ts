// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import prisma from '../../lib/prisma'
import { VerificationStatus } from '@prisma/client'

export interface IndividualVesselFilters {
  vesselTypeId?: string
  verificationStatus?: VerificationStatus
}

export const individualVesselService = {
  async list(filters: IndividualVesselFilters) {
    const where: Record<string, unknown> = {}
    if (filters.vesselTypeId) where.vesselTypeId = filters.vesselTypeId
    if (filters.verificationStatus) where.verificationStatus = filters.verificationStatus

    const [data, count] = await Promise.all([
      prisma.individualVessel.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: { vesselType: true, dataSource: true },
      }),
      prisma.individualVessel.count({ where }),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.individualVessel.findUnique({
      where: { id },
      include: { vesselType: true, dataSource: true },
    })
  },
}
