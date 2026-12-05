// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import prisma from '../../lib/prisma'

export interface DomainUsage {
  domain: string
  model: string
  recordCount: number
}

export interface DataSourceUsageSummary {
  dataSourceId: string
  domains: DomainUsage[]
  totalRecords: number
  isInUse: boolean
}

const DOMAIN_LABELS: Record<string, string> = {
  port: 'PORT',
  cargo: 'CARGO',
  vesselType: 'VESSEL_TYPE',
  route: 'ROUTE',
  individualVessel: 'INDIVIDUAL_VESSEL',
  commodityMarketData: 'MARKET',
  freightData: 'FREIGHT',
  weatherObservation: 'WEATHER_OBSERVATION',
  weatherForecastSnapshot: 'WEATHER_FORECAST',
  portCongestionObservation: 'PORT_CONGESTION',
}

async function countRecordsForDomain(
  modelName: keyof typeof prisma,
  dataSourceId: string
): Promise<number> {
  const count = await (prisma[modelName] as any).count({
    where: { dataSourceId },
  })
  return count
}

export const dataSourceUsageService = {
  async getUsageSummary(dataSourceId: string): Promise<DataSourceUsageSummary> {
    const [portCount, cargoCount, vesselTypeCount, routeCount, individualVesselCount, commodityMarketDataCount, freightDataCount, weatherObservationCount, weatherForecastSnapshotCount, portCongestionObservationCount] = await Promise.all([
      countRecordsForDomain('port', dataSourceId),
      countRecordsForDomain('cargo', dataSourceId),
      countRecordsForDomain('vesselType', dataSourceId),
      countRecordsForDomain('route', dataSourceId),
      countRecordsForDomain('individualVessel', dataSourceId),
      countRecordsForDomain('commodityMarketData', dataSourceId),
      countRecordsForDomain('freightData', dataSourceId),
      countRecordsForDomain('weatherObservation', dataSourceId),
      countRecordsForDomain('weatherForecastSnapshot', dataSourceId),
      countRecordsForDomain('portCongestionObservation', dataSourceId),
    ])

    const domains: DomainUsage[] = [
      { domain: DOMAIN_LABELS.port, model: 'Port', recordCount: portCount },
      { domain: DOMAIN_LABELS.cargo, model: 'Cargo', recordCount: cargoCount },
      { domain: DOMAIN_LABELS.vesselType, model: 'VesselType', recordCount: vesselTypeCount },
      { domain: DOMAIN_LABELS.route, model: 'Route', recordCount: routeCount },
      { domain: DOMAIN_LABELS.individualVessel, model: 'IndividualVessel', recordCount: individualVesselCount },
      { domain: DOMAIN_LABELS.commodityMarketData, model: 'CommodityMarketData', recordCount: commodityMarketDataCount },
      { domain: DOMAIN_LABELS.freightData, model: 'FreightData', recordCount: freightDataCount },
      { domain: DOMAIN_LABELS.weatherObservation, model: 'WeatherObservation', recordCount: weatherObservationCount },
      { domain: DOMAIN_LABELS.weatherForecastSnapshot, model: 'WeatherForecastSnapshot', recordCount: weatherForecastSnapshotCount },
      { domain: DOMAIN_LABELS.portCongestionObservation, model: 'PortCongestionObservation', recordCount: portCongestionObservationCount },
    ].filter(d => d.recordCount > 0)

    const totalRecords = domains.reduce((sum, d) => sum + d.recordCount, 0)

    return {
      dataSourceId,
      domains,
      totalRecords,
      isInUse: totalRecords > 0,
    }
  },

  async exists(dataSourceId: string): Promise<boolean> {
    const count = await prisma.dataSource.count({
      where: { id: dataSourceId },
    })
    return count > 0
  },
}
