// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import prisma from '../../lib/prisma'

export const cargoService = {
  async list() {
    const [data, count] = await Promise.all([
      prisma.cargo.findMany({
        orderBy: [{ cargoType: 'asc' }, { name: 'asc' }],
        include: { dataSource: true },
      }),
      prisma.cargo.count(),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.cargo.findUnique({
      where: { id },
      include: { dataSource: true },
    })
  },
}
