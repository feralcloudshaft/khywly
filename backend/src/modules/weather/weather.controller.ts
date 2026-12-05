import { Request, Response, NextFunction } from 'express'
import { weatherService } from './weather.service'
import { weatherIngestionService, IngestionError, validateIngestInput } from './weatherIngestion.service'
import { weatherForecastRetrievalService } from './weatherForecastRetrieval.service'
import { InvalidFilterError } from './weatherForecastRetrieval.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'
import { validateCoordinates } from './providers/openMeteo.mapper'
import { WeatherProviderError } from './providers/openMeteo.client'
import type { PersistenceMode } from '../../providers/ingestion.types'

const ALLOWED_FRESHNESS = ['STATIC', 'HISTORICAL', 'PERIODIC', 'DYNAMIC'] as const

function handleProviderError(err: unknown, res: Response, next: NextFunction) {
  if (err instanceof WeatherProviderError) {
    return res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
      },
    })
  }
  return next(err)
}

export const weatherController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { portId, freshnessType } = req.query

      if (freshnessType && !(ALLOWED_FRESHNESS as readonly string[]).includes(freshnessType as string)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_FILTER',
            message: 'Invalid freshnessType filter',
            field: 'freshnessType',
            expected: ALLOWED_FRESHNESS.join(', '),
          },
        })
      }

      const { data, count } = await weatherService.list({
        portId: portId as string | undefined,
        freshnessType: freshnessType as any,
      })

      res.json(
        successEnvelope(data, {
          domain: 'weather',
          count,
          mvpBoundary:
            'Stored observations only; no live weather feed, no forecasting; Historical Weather ≠ Live Weather; Weather Observation ≠ Weather Forecast; timestamps must be interpreted using observedAt; freshnessType must be respected',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const record = await weatherService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('WeatherObservation', id))
      res.json(
        successEnvelope(record, {
          domain: 'weather',
          count: 1,
          mvpBoundary:
            'WeatherObservation — per-element provenance; observedAt is observation time, createdAt is DB creation time; freshnessType distinguishes historical/periodic/dynamic',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getCurrentByCoordinates(req: Request, res: Response, next: NextFunction) {
    try {
      const { latitude, longitude } = req.query
      if (latitude === undefined || longitude === undefined) {
        return res.status(400).json({
          error: {
            code: 'INVALID_COORDINATES',
            message: 'Latitude and longitude must be valid geographic coordinates',
            field: 'latitude/longitude',
            expected: 'latitude -90 to 90, longitude -180 to 180',
          },
        })
      }

      const coords = validateCoordinates(latitude, longitude)
      if ('error' in coords) {
        return res.status(400).json({
          error: {
            code: 'INVALID_COORDINATES',
            message: coords.error,
          },
        })
      }

      const result = await weatherService.getCurrentByCoordinates(coords.latitude, coords.longitude)

      return res.json({
        data: {
          coordinates: result.mapped.coordinates,
          current: result.mapped.current,
        },
        meta: {
          domain: 'weather',
          dataType: 'CURRENT_WEATHER',
          provider: 'Open-Meteo',
          count: 1,
          mvpBoundary: 'Current weather represents provider current conditions; not historical or forecast',
        },
        provenance: {
          sourceName: result.dataSource.name,
          organization: result.dataSource.organization,
          website: result.dataSource.website,
          verificationStatus: result.dataSource.verificationStatus,
          accessType: result.dataSource.accessType,
          freshnessType: 'DYNAMIC',
          observedAt: result.mapped.current.observedAt,
          retrievedAt: result.retrievedAt,
          timezone: result.mapped.rawProvider.timezone,
          timezoneAbbreviation: result.mapped.rawProvider.timezoneAbbreviation,
        },
        persisted: result.persisted,
        limitations: [
          'Current weather represents provider-reported current conditions at retrieval time',
          'Historical Data ≠ Current Weather ≠ Forecast — this response is current weather',
          'All coordinates validated per Open-Meteo provider semantics',
          'Persisted observation preserves provider observedAt as observedAt and retrieval time as retrievedAt',
        ],
      })
    } catch (err) {
      if (err instanceof WeatherProviderError) return handleProviderError(err, res, next)
      return next(err)
    }
  },

  async getCurrentByPort(req: Request, res: Response, next: NextFunction) {
    try {
      const portId = req.params.portId as string
      const result = await weatherService.getCurrentByPort(portId)

      if ('notFound' in result) {
        return res.status(404).json({
          error: {
            code: 'NOT_FOUND',
            message: 'Port not found',
            id: portId,
          },
        })
      }

      if ('coordinatesUnavailable' in result) {
        return res.status(409).json({
          error: {
            code: 'PORT_COORDINATES_UNAVAILABLE',
            message: 'Weather retrieval requires verified port coordinates',
          },
        })
      }

      return res.json({
        data: {
          port: result.port,
          coordinates: result.mapped.coordinates,
          current: result.mapped.current,
        },
        meta: {
          domain: 'weather',
          dataType: 'CURRENT_WEATHER',
          provider: 'Open-Meteo',
          count: 1,
          mvpBoundary: 'Current weather for port coordinates; not historical or forecast',
        },
        provenance: {
          sourceName: result.dataSource.name,
          organization: result.dataSource.organization,
          website: result.dataSource.website,
          verificationStatus: result.dataSource.verificationStatus,
          accessType: result.dataSource.accessType,
          freshnessType: 'DYNAMIC',
          observedAt: result.mapped.current.observedAt,
          retrievedAt: result.retrievedAt,
          timezone: result.mapped.rawProvider.timezone,
          timezoneAbbreviation: result.mapped.rawProvider.timezoneAbbreviation,
        },
        persisted: result.persisted,
        limitations: [
          'Current weather for verified port coordinates',
          'Historical Data ≠ Current Weather ≠ Forecast — this response is current weather',
          'Port coordinates must be verified; missing coordinates return PORT_COORDINATES_UNAVAILABLE',
        ],
      })
    } catch (err) {
      if (err instanceof WeatherProviderError) return handleProviderError(err, res, next)
      return next(err)
    }
  },

  async getForecastByCoordinates(req: Request, res: Response, next: NextFunction) {
    try {
      const { latitude, longitude, forecastDays } = req.query
      if (latitude === undefined || longitude === undefined) {
        return res.status(400).json({
          error: {
            code: 'INVALID_COORDINATES',
            message: 'Latitude and longitude must be valid geographic coordinates',
            field: 'latitude/longitude',
            expected: 'latitude -90 to 90, longitude -180 to 180',
          },
        })
      }

      const coords = validateCoordinates(latitude, longitude)
      if ('error' in coords) {
        return res.status(400).json({
          error: {
            code: 'INVALID_COORDINATES',
            message: coords.error,
          },
        })
      }

      let days: number | undefined
      if (forecastDays !== undefined) {
        const rawDays = Array.isArray(forecastDays) ? forecastDays[0] : forecastDays
        const parsed = typeof rawDays === 'string' ? parseInt(rawDays as string, 10) : (rawDays as unknown as number)
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > 16) {
          return res.status(400).json({
            error: {
              code: 'INVALID_FORECAST_DAYS',
              message: 'forecastDays must be an integer between 1 and 16',
              field: 'forecastDays',
              expected: '1 to 16',
            },
          })
        }
        days = parsed
      }

      const result = await weatherService.getForecastByCoordinates(coords.latitude, coords.longitude, days)

      return res.json({
        data: {
          coordinates: result.mapped.coordinates,
          forecast: result.mapped.forecast,
        },
        meta: {
          domain: 'weather',
          dataType: 'FORECAST',
          provider: 'Open-Meteo',
          count: result.mapped.forecast.length,
          mvpBoundary: 'Forecast is provider-generated prediction, not historical or actual observation',
        },
        provenance: {
          sourceName: 'Open-Meteo',
          organization: 'Open-Meteo',
          website: 'https://open-meteo.com/',
          verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
          accessType: 'OPEN_PUBLIC',
          freshnessType: 'DYNAMIC',
          retrievedAt: result.retrievedAt,
          timezone: result.mapped.rawProvider.timezone,
          timezoneAbbreviation: result.mapped.rawProvider.timezoneAbbreviation,
        },
        limitations: [
          'Forecast data represents provider-generated predictions and must not be interpreted as historical or actual AIS/weather observations',
          'Historical Data ≠ Current Weather ≠ Forecast — this response is forecast',
          'Forecast is not persisted into WeatherObservation',
        ],
      })
    } catch (err) {
      if (err instanceof WeatherProviderError) return handleProviderError(err, res, next)
      return next(err)
    }
  },

  async getLive(req: Request, res: Response, next: NextFunction) {
    try {
      const { latitude, longitude, portId, timezone } = req.query

      let resolvedLatitude: number
      let resolvedLongitude: number

      if (portId) {
        const result = await weatherService.resolvePortCoordinates(portId as string)

        if ('notFound' in result) {
          return res.status(404).json({
            error: {
              code: 'NOT_FOUND',
              message: 'Port not found',
              id: portId,
            },
          })
        }

        if ('coordinatesUnavailable' in result) {
          return res.status(400).json({
            error: {
              code: 'PORT_COORDINATES_UNAVAILABLE',
              message: 'Port does not have valid coordinates for weather lookup',
            },
          })
        }

        resolvedLatitude = result.latitude
        resolvedLongitude = result.longitude
      } else {
        if (latitude === undefined || longitude === undefined) {
          return res.status(400).json({
            error: {
              code: 'INVALID_COORDINATES',
              message: 'Latitude and longitude must be valid geographic coordinates',
              field: 'latitude/longitude',
              expected: 'latitude -90 to 90, longitude -180 to 180',
            },
          })
        }

        const coords = validateCoordinates(latitude, longitude)
        if ('error' in coords) {
          return res.status(400).json({
            error: {
              code: 'INVALID_COORDINATES',
              message: coords.error,
            },
          })
        }

        resolvedLatitude = coords.latitude
        resolvedLongitude = coords.longitude
      }

      const result = await weatherService.getLiveWeather(resolvedLatitude, resolvedLongitude, timezone as string | undefined)

      return res.json({
        data: {
          source: result.source,
          dataType: result.dataType,
          coordinates: result.coordinates,
          timezone: result.timezone,
          hourly: result.hourly,
        },
        meta: {
          domain: 'weather',
          dataType: 'LIVE_PROVIDER_WEATHER',
          provider: 'Open-Meteo',
          count: result.hourly.length,
          mvpBoundary: 'Provider-backed weather response. This endpoint does not represent AIS data, port congestion, or a shipment-specific weather assessment.',
        },
        provenance: {
          provider: 'Open-Meteo',
          dataClassification: 'LIVE_OR_PROVIDER_RESPONSE',
          retrievedAt: result.retrievedAt,
        },
        limitations: [
          'Provider weather data is location-based and not vessel-specific.',
          'Forecast data is not the same as a historical weather observation.',
          'Weather data alone does not determine navigational safety.',
        ],
      })
    } catch (err) {
      if (err instanceof WeatherProviderError) return handleProviderError(err, res, next)
      return next(err)
    }
  },

  async ingestForecast(req: Request, res: Response, next: NextFunction) {
    try {
      const { portId, latitude, longitude, timezone, persistenceMode } = req.body

      const pm = persistenceMode as PersistenceMode | undefined

      const validation = validateIngestInput({ portId, latitude, longitude, persistenceMode: pm })
      if (!validation.valid) {
        return res.status(validation.status).json({
          error: validation.error,
        })
      }

      const result = await weatherIngestionService.ingestForecast({
        portId,
        latitude,
        longitude,
        timezone,
        persistenceMode: pm,
      })

      return res.status(result.persisted ? 201 : 200).json({
        data: {
          provider: result.provider,
          fetchedAt: result.fetchedAt,
          persistenceMode: result.persistenceMode,
          persisted: result.persisted,
          coordinates: result.coordinates,
          timezone: result.timezone,
          hourly: result.hourly,
          ...(result.snapshotCount !== undefined ? { snapshotCount: result.snapshotCount } : {}),
          ...(result.error ? { error: result.error } : {}),
        },
        meta: {
          domain: 'weather',
          dataType: 'FORECAST_INGESTION',
          provider: 'Open-Meteo',
          count: result.hourly.length,
          mvpBoundary: 'Controlled forecast ingestion. Forecast ≠ Observation. PersistenceMode.NONE creates no database records. PersistenceMode.EXPLICIT writes only to weather_forecast_snapshots — never to weather_observations.',
        },
        limitations: [
          'Forecast data represents provider-generated predictions and must not be interpreted as historical or actual observations.',
          'Forecast ≠ Observation — forecast snapshots are stored in weather_forecast_snapshots, not weather_observations.',
          'PersistenceMode.NONE creates no database records.',
          'PersistenceMode.EXPLICIT requires a registered DataSource record.',
        ],
      })
    } catch (err) {
      if (err instanceof IngestionError) {
        return res.status(err.status).json({
          error: {
            code: err.code,
            message: err.message,
          },
        })
      }
      if (err instanceof WeatherProviderError) return handleProviderError(err, res, next)
      return next(err)
    }
  },

  async listForecastSnapshots(req: Request, res: Response, next: NextFunction) {
    try {
      const { portId, dataSourceId, from, to } = req.query

      const result = await weatherForecastRetrievalService.list({
        portId: portId as string | undefined,
        dataSourceId: dataSourceId as string | undefined,
        from: from as string | undefined,
        to: to as string | undefined,
      })

      res.json(
        successEnvelope(result.data, {
          domain: 'weather',
          count: result.count,
          mvpBoundary:
            'Only explicitly persisted provider forecast snapshots are returned. Forecast data is not an observed weather record.',
        })
      )
    } catch (err) {
      if (err instanceof InvalidFilterError) {
        return res.status(400).json({
          error: {
            code: 'INVALID_FILTER',
            field: err.field,
          },
        })
      }
      return next(err)
    }
  },

  async getForecastSnapshotById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const record = await weatherForecastRetrievalService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('WeatherForecastSnapshot', id))
      res.json(successEnvelope(record, { domain: 'weather', count: 1, mvpBoundary: 'Forecast snapshot retrieval — Forecast ≠ Observation. Only explicitly persisted forecast snapshots are returned.' }))
    } catch (err) {
      return next(err)
    }
  },

  async getLatestForecast(req: Request, res: Response, next: NextFunction) {
    try {
      const { portId, dataSourceId } = req.query

      const result = await weatherForecastRetrievalService.getLatest({
        portId: portId as string | undefined,
        dataSourceId: dataSourceId as string | undefined,
      })

      res.json(
        successEnvelope(result.data, {
          domain: 'weather',
          count: result.count,
          mvpBoundary:
            'Latest persisted forecast snapshot set. Only explicitly persisted provider forecast snapshots are returned. Forecast data is not an observed weather record. Latest is determined by most recent fetchedAt.',
        })
      )
    } catch (err) {
      return next(err)
    }
  },
}
