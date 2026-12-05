// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Weather Ingestion Service — controlled ingestion layer for weather forecast data
//
// Core principle: PROVIDER FETCH ≠ AUTOMATIC DATABASE RECORD
// This service implements the fetch → validate → map → persist workflow.
// Persistence is ONLY executed when PersistenceMode.EXPLICIT is requested.
// PersistenceMode.NONE returns data without any database writes.
//
// CRITICAL: Forecast ≠ Observation.
// Forecast data is persisted ONLY into WeatherForecastSnapshot.
// Forecast data is NEVER persisted into WeatherObservation.

import prisma from '../../lib/prisma'
import { fetchHourlyForecast } from './providers/openMeteo.client'
import { mapHourlyResponse, validateCoordinates } from './providers/openMeteo.mapper'
import type { HourlyForecastMapped, HourlyForecastPoint } from './providers/openMeteo.types'
import type { PersistenceMode } from '../../providers/ingestion.types'
import { dataSourceRegistry, DataSourceNotFoundError } from '../data-sources/dataSourceRegistry.service'

// ---------------------------------------------------------------------------
// Input types
// ---------------------------------------------------------------------------

export interface IngestForecastInput {
  portId?: string
  latitude?: number
  longitude?: number
  timezone?: string
  persistenceMode?: PersistenceMode
}

// ---------------------------------------------------------------------------
// Result types
// ---------------------------------------------------------------------------

export interface IngestForecastResult {
  provider: string
  fetchedAt: string
  persistenceMode: PersistenceMode
  persisted: boolean
  coordinates: { latitude: number; longitude: number }
  timezone: string | undefined
  hourly: HourlyForecastPoint[]
  snapshotCount?: number
  error?: string
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

export function validateIngestInput(input: IngestForecastInput): { valid: true; latitude: number; longitude: number } | { valid: false; status: number; error: { code: string; message: string; field?: string; expected?: string } } {
  const { portId, latitude, longitude, persistenceMode } = input

  // Validate persistence mode
  if (persistenceMode !== undefined && persistenceMode !== 'NONE' && persistenceMode !== 'EXPLICIT') {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'INVALID_PERSISTENCE_MODE',
        message: 'persistenceMode must be NONE or EXPLICIT',
        field: 'persistenceMode',
        expected: 'NONE, EXPLICIT',
      },
    }
  }

  // Must have portId OR latitude+longitude
  if (!portId && (latitude === undefined || longitude === undefined)) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'MISSING_COORDINATES',
        message: 'Either portId or both latitude and longitude must be provided',
        field: 'portId/latitude/longitude',
        expected: 'portId (string) or latitude (-90 to 90) + longitude (-180 to 180)',
      },
    }
  }

  // If latitude+longitude provided, validate them
  if (latitude !== undefined && longitude !== undefined) {
    const coords = validateCoordinates(latitude, longitude)
    if ('error' in coords) {
      return {
        valid: false,
        status: 400,
        error: {
          code: 'INVALID_COORDINATES',
          message: coords.error,
        },
      }
    }
    return { valid: true, latitude: coords.latitude, longitude: coords.longitude }
  }

  // portId provided but no coordinates — will resolve from port later
  // Return a placeholder; actual resolution happens in the service
  return { valid: true, latitude: 0, longitude: 0 }
}

// ---------------------------------------------------------------------------
// Port coordinate resolution
// ---------------------------------------------------------------------------

async function resolvePortCoordinates(portId: string): Promise<
  | { resolved: true; latitude: number; longitude: number }
  | { resolved: false; status: number; error: { code: string; message: string; id?: string } }
> {
  const port = await prisma.port.findUnique({ where: { id: portId } })
  if (!port) {
    return {
      resolved: false,
      status: 404,
      error: { code: 'NOT_FOUND', message: 'Port not found', id: portId },
    }
  }
  if (port.latitude == null || port.longitude == null) {
    return {
      resolved: false,
      status: 409,
      error: { code: 'PORT_COORDINATES_UNAVAILABLE', message: 'Port does not have valid coordinates for weather lookup' },
    }
  }
  return { resolved: true, latitude: port.latitude, longitude: port.longitude }
}

// ---------------------------------------------------------------------------
// Persistence
// ---------------------------------------------------------------------------

async function persistForecastSnapshots(
  mapped: HourlyForecastMapped,
  fetchedAt: Date,
  portId: string | null,
  dataSourceId: string | null,
): Promise<number> {
  const snapshots = mapped.forecast.map((point) => ({
    portId,
    latitude: mapped.coordinates.latitude,
    longitude: mapped.coordinates.longitude,
    forecastFor: new Date(point.time),
    fetchedAt,
    temperature: point.temperature2m,
    windSpeed: point.windSpeed10m,
    windDirection: point.windDirection10m,
    precipitation: point.precipitation,
    visibility: point.visibility,
    weatherCode: point.weatherCode,
    providerName: 'open-meteo',
    dataSourceId,
    verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION' as const,
    accessType: 'OPEN_PUBLIC' as const,
    freshnessType: 'DYNAMIC' as const,
  }))

  const result = await prisma.weatherForecastSnapshot.createMany({ data: snapshots })
  return result.count
}

// ---------------------------------------------------------------------------
// Main ingestion method
// ---------------------------------------------------------------------------

export const weatherIngestionService = {
  /**
   * Ingest weather forecast data from Open-Meteo provider.
   *
   * Workflow:
   *   1. Validate input (coordinates or portId, persistenceMode)
   *   2. Resolve port coordinates if portId provided
   *   3. Fetch forecast from provider
   *   4. Map to normalized DTO
   *   5. If EXPLICIT: resolve DataSource, persist snapshots
   *   6. Return result
   *
   * PersistenceMode.NONE: no database writes
   * PersistenceMode.EXPLICIT: writes to weather_forecast_snapshots ONLY
   *   - NEVER writes to weather_observations
   *   - Requires a valid DataSource record (resolved by name "Open-Meteo")
   */
  async ingestForecast(input: IngestForecastInput): Promise<IngestForecastResult> {
    const mode: PersistenceMode = input.persistenceMode ?? 'NONE'
    const fetchedAt = new Date()
    const retrievedAt = fetchedAt.toISOString()

    // Step 1: Resolve coordinates
    let latitude: number
    let longitude: number
    let portId: string | null = input.portId ?? null

    if (input.portId) {
      const portResult = await resolvePortCoordinates(input.portId)
      if (!portResult.resolved) {
        throw new IngestionError(portResult.status, portResult.error.code, portResult.error.message)
      }
      latitude = portResult.latitude
      longitude = portResult.longitude
    } else {
      // Coordinates were already validated in validateIngestInput
      latitude = input.latitude!
      longitude = input.longitude!
    }

    // Step 2: Fetch from provider
    const raw = await fetchHourlyForecast(latitude, longitude)
    const mapped: HourlyForecastMapped = mapHourlyResponse(raw, retrievedAt)

    // Step 3: Handle persistence
    let persisted = false
    let snapshotCount: number | undefined
    let dataSourceError: string | undefined

    if (mode === 'EXPLICIT') {
      // Resolve DataSource — required for EXPLICIT persistence
      const dataSource = await dataSourceRegistry.getByName('Open-Meteo')
      if (!dataSource) {
        // DataSource not found — do not persist, report the issue
        dataSourceError = 'DataSource "Open-Meteo" not found in registry. Register the data source before using EXPLICIT persistence.'
      } else {
        try {
          snapshotCount = await persistForecastSnapshots(mapped, fetchedAt, portId, dataSource.id)
          persisted = true
        } catch {
          // Persistence failed — return result without persisted flag
          dataSourceError = 'Failed to persist forecast snapshots'
        }
      }
    }

    return {
      provider: 'open-meteo',
      fetchedAt: retrievedAt,
      persistenceMode: mode,
      persisted,
      coordinates: mapped.coordinates,
      timezone: mapped.rawProvider.timezone,
      hourly: mapped.forecast,
      snapshotCount,
      error: dataSourceError,
    }
  },
}

// ---------------------------------------------------------------------------
// Domain error for ingestion failures
// ---------------------------------------------------------------------------

export class IngestionError extends Error {
  status: number
  code: string
  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'IngestionError'
    this.status = status
    this.code = code
  }
}

// Re-export for convenience
export { DataSourceNotFoundError }
