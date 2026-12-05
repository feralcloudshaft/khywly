// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import prisma from '../../lib/prisma'
import { DataFreshnessType } from '@prisma/client'
import { fetchCurrentWeather, fetchHourlyForecast } from './providers/openMeteo.client'
import { mapCurrentResponse, mapHourlyResponse } from './providers/openMeteo.mapper'
import type { CurrentWeatherMapped, HourlyForecastMapped, HourlyForecastPoint } from './providers/openMeteo.types'

export interface WeatherFilters {
  portId?: string
  freshnessType?: DataFreshnessType
}

export interface LiveWeatherResult {
  source: string
  dataType: string
  coordinates: { latitude: number; longitude: number }
  timezone: string | undefined
  hourly: HourlyForecastPoint[]
  retrievedAt: string
}

async function getOrCreateOpenMeteoDataSource() {
  const existing = await prisma.dataSource.findUnique({ where: { name: 'Open-Meteo' } })
  if (existing) return existing
  return prisma.dataSource.create({
    data: {
      name: 'Open-Meteo',
      organization: 'Open-Meteo',
      website: 'https://open-meteo.com/',
      sourceType: 'Weather Provider',
      description: 'Open-Meteo open weather API — current weather and hourly forecast',
      accessType: 'OPEN_PUBLIC',
      verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
    },
  })
}

function parseObservedAt(observedAtStr: string, fallbackIso: string): Date {
  const d = new Date(observedAtStr)
  if (!Number.isNaN(d.getTime())) return d
  return new Date(fallbackIso)
}

export const weatherService = {
  async list(filters: WeatherFilters) {
    const where: Record<string, unknown> = {}
    if (filters.portId) where.portId = filters.portId
    if (filters.freshnessType) where.freshnessType = filters.freshnessType

    const [data, count] = await Promise.all([
      prisma.weatherObservation.findMany({
        where,
        orderBy: { observedAt: 'desc' },
        include: { port: true, dataSource: true },
      }),
      prisma.weatherObservation.count({ where }),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.weatherObservation.findUnique({
      where: { id },
      include: { port: true, dataSource: true },
    })
  },

  async getCurrentByCoordinates(latitude: number, longitude: number) {
    const retrievedAt = new Date().toISOString()
    const raw = await fetchCurrentWeather(latitude, longitude)
    const mapped: CurrentWeatherMapped = mapCurrentResponse(raw, retrievedAt)

    // Persist current observation — deduplicate by coordinates + observedAt + source
    const dataSource = await getOrCreateOpenMeteoDataSource()
    const observedAt = parseObservedAt(mapped.current.observedAt, retrievedAt)

    // Deduplication: same lat/lon (exact), observedAt, and dataSource
    const existing = await prisma.weatherObservation.findFirst({
      where: {
        latitude: mapped.coordinates.latitude,
        longitude: mapped.coordinates.longitude,
        portId: null,
        observedAt,
        dataSourceId: dataSource.id,
      },
    })

    let persisted: unknown = null
    if (existing) {
      persisted = existing
    } else {
      try {
        persisted = await prisma.weatherObservation.create({
          data: {
            latitude: mapped.coordinates.latitude,
            longitude: mapped.coordinates.longitude,
            portId: null,
            temperature: mapped.current.temperature2m,
            windSpeed: mapped.current.windSpeed10m,
            windDirection: mapped.current.windDirection10m,
            precipitation: mapped.current.precipitation,
            visibility: null, // current endpoint does not provide visibility
            observedAt,
            dataSourceId: dataSource.id,
            verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
            accessType: 'OPEN_PUBLIC',
            freshnessType: 'DYNAMIC' as DataFreshnessType,
          },
          include: { port: true, dataSource: true },
        })
      } catch {
        // If creation fails (e.g., race), fall through without persisted
        persisted = null
      }
    }

    return { mapped, persisted, dataSource, retrievedAt }
  },

  async getCurrentByPort(portId: string) {
    const port = await prisma.port.findUnique({ where: { id: portId } })
    if (!port) return { notFound: true as const }
    if (port.latitude == null || port.longitude == null) {
      return { coordinatesUnavailable: true as const, port }
    }

    const retrievedAt = new Date().toISOString()
    const raw = await fetchCurrentWeather(port.latitude, port.longitude)
    const mapped: CurrentWeatherMapped = mapCurrentResponse(raw, retrievedAt)

    const dataSource = await getOrCreateOpenMeteoDataSource()
    const observedAt = parseObservedAt(mapped.current.observedAt, retrievedAt)

    const existing = await prisma.weatherObservation.findFirst({
      where: {
        portId: port.id,
        observedAt,
        dataSourceId: dataSource.id,
      },
    })

    let persisted: unknown = null
    if (existing) {
      persisted = existing
    } else {
      try {
        persisted = await prisma.weatherObservation.create({
          data: {
            portId: port.id,
            latitude: port.latitude,
            longitude: port.longitude,
            temperature: mapped.current.temperature2m,
            windSpeed: mapped.current.windSpeed10m,
            windDirection: mapped.current.windDirection10m,
            precipitation: mapped.current.precipitation,
            visibility: null,
            observedAt,
            dataSourceId: dataSource.id,
            verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
            accessType: 'OPEN_PUBLIC',
            freshnessType: 'DYNAMIC' as DataFreshnessType,
          },
          include: { port: true, dataSource: true },
        })
      } catch {
        persisted = null
      }
    }

    return { mapped, persisted, dataSource, retrievedAt, port }
  },

  async getForecastByCoordinates(latitude: number, longitude: number, forecastDays?: number) {
    const retrievedAt = new Date().toISOString()
    const raw = await fetchHourlyForecast(latitude, longitude, forecastDays)
    const mapped: HourlyForecastMapped = mapHourlyResponse(raw, retrievedAt)
    // Forecast is NOT persisted into WeatherObservation — returned as provider data only
    return { mapped, retrievedAt }
  },

  async getLiveWeather(latitude: number, longitude: number, timezone?: string) {
    const retrievedAt = new Date().toISOString()
    const raw = await fetchHourlyForecast(latitude, longitude)
    const mapped: HourlyForecastMapped = mapHourlyResponse(raw, retrievedAt)

    return {
      source: 'open-meteo',
      dataType: 'provider_weather_response',
      coordinates: mapped.coordinates,
      timezone: timezone ?? mapped.rawProvider.timezone,
      hourly: mapped.forecast,
      retrievedAt,
    }
  },

  async resolvePortCoordinates(portId: string) {
    const port = await prisma.port.findUnique({ where: { id: portId } })
    if (!port) return { notFound: true as const }
    if (port.latitude == null || port.longitude == null) {
      return { coordinatesUnavailable: true as const, port }
    }
    return { latitude: port.latitude, longitude: port.longitude, port }
  },
}
