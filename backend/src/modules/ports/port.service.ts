// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import prisma from '../../lib/prisma'

export const portService = {
  async list() {
    const [data, count] = await Promise.all([
      prisma.port.findMany({
        orderBy: { name: 'asc' },
        include: { dataSource: true },
      }),
      prisma.port.count(),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.port.findUnique({
      where: { id },
      include: { dataSource: true },
    })
  },
}
