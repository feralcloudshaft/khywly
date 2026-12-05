import prisma from '../../lib/prisma'

export const routeService = {
  async list() {
    const [data, count] = await Promise.all([
      prisma.route.findMany({
        orderBy: { createdAt: 'desc' },
        include: { dataSource: true, originPort: true, destinationPort: true },
      }),
      prisma.route.count(),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.route.findUnique({
      where: { id },
      include: { dataSource: true, originPort: true, destinationPort: true },
    })
  },
}
