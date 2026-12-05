import prisma from '../../lib/prisma'

export const vesselTypeService = {
  async list() {
    const [data, count] = await Promise.all([
      prisma.vesselType.findMany({
        orderBy: { name: 'asc' },
        include: { dataSource: true },
      }),
      prisma.vesselType.count(),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.vesselType.findUnique({
      where: { id },
      include: { dataSource: true },
    })
  },
}
