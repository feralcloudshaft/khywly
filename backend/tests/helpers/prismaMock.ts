// free signals: https://194-242-56-10.sslip.io/m/gh
// Global registration of module mocks.
// Imported FIRST (via tests/setup/mockModules.ts) so every test runs with:
//   - a fully mocked prisma client (no real DB, no destructive ops)
//   - mocked provider fetch functions (no external calls at test time)
// Tests configure behavior via vi.mocked(prisma.xxx.yyy) / vi.mocked(client.fetchX).

import { vi } from 'vitest'

vi.mock('../../src/lib/prisma', () => {
  const m = () => ({
    findMany: vi.fn().mockResolvedValue([]),
    count: vi.fn().mockResolvedValue(0),
    findUnique: vi.fn().mockResolvedValue(null),
    findFirst: vi.fn().mockResolvedValue(null),
    create: vi.fn().mockResolvedValue({ id: 'mock-id' }),
    createMany: vi.fn().mockResolvedValue({ count: 0 }),
    update: vi.fn().mockResolvedValue({ id: 'mock-id' }),
    delete: vi.fn().mockResolvedValue({ id: 'mock-id' }),
    upsert: vi.fn().mockResolvedValue({ id: 'mock-id' }),
  })
  const mock = {
    port: m(),
    cargo: m(),
    vesselType: m(),
    route: m(),
    dataSource: m(),
    individualVessel: m(),
    commodityMarketData: m(),
    freightData: m(),
    portCongestionObservation: m(),
    weatherObservation: m(),
    weatherForecastSnapshot: m(),
  }
  return { default: mock, prisma: mock }
})

vi.mock('../../src/modules/weather/providers/openMeteo.client', async () => {
  const actual = await vi.importActual<typeof import('../../src/modules/weather/providers/openMeteo.client')>(
    '../../src/modules/weather/providers/openMeteo.client'
  )
  return {
    ...actual,
    fetchCurrentWeather: vi.fn(),
    fetchHourlyForecast: vi.fn(),
  }
})
