import {
  OpenMeteoCurrentResponse,
  OpenMeteoHourlyResponse,
  CurrentWeatherMapped,
  HourlyForecastMapped,
} from './openMeteo.types'
import { WeatherProviderError } from './openMeteo.client'

function isValidNumber(n: unknown): n is number {
  return typeof n === 'number' && !Number.isNaN(n)
}

export function validateCoordinates(latitude: unknown, longitude: unknown): { latitude: number; longitude: number } | { error: string } {
  const lat = typeof latitude === 'string' ? parseFloat(latitude) : (latitude as number)
  const lon = typeof longitude === 'string' ? parseFloat(longitude) : (longitude as number)
  if (!isValidNumber(lat) || lat < -90 || lat > 90) return { error: 'Latitude must be a number between -90 and 90' }
  if (!isValidNumber(lon) || lon < -180 || lon > 180) return { error: 'Longitude must be a number between -180 and 180' }
  return { latitude: lat, longitude: lon }
}

export function mapCurrentResponse(
  raw: unknown,
  retrievedAt: string
): CurrentWeatherMapped {
  const r = raw as OpenMeteoCurrentResponse

  if (!r || typeof r.latitude !== 'number' || typeof r.longitude !== 'number' || !r.current || typeof r.current.time !== 'string') {
    throw new WeatherProviderError(
      'WEATHER_PROVIDER_INVALID_RESPONSE',
      'Missing expected fields in current weather provider response',
      502
    )
  }

  return {
    coordinates: {
      latitude: r.latitude,
      longitude: r.longitude,
    },
    current: {
      temperature2m: r.current.temperature_2m ?? null,
      windSpeed10m: r.current.wind_speed_10m ?? null,
      windDirection10m: r.current.wind_direction_10m ?? null,
      precipitation: r.current.precipitation ?? null,
      weatherCode: r.current.weather_code ?? null,
      observedAt: r.current.time,
    },
    rawProvider: {
      timezone: r.timezone,
      timezoneAbbreviation: r.timezone_abbreviation,
      utcOffsetSeconds: r.utc_offset_seconds,
      elevation: r.elevation,
      retrievedAt,
    },
  }
}

export function mapHourlyResponse(
  raw: unknown,
  retrievedAt: string
): HourlyForecastMapped {
  const r = raw as OpenMeteoHourlyResponse

  if (!r || typeof r.latitude !== 'number' || typeof r.longitude !== 'number' || !r.hourly || !Array.isArray(r.hourly.time)) {
    throw new WeatherProviderError(
      'WEATHER_PROVIDER_INVALID_RESPONSE',
      'Missing expected fields in hourly forecast provider response',
      502
    )
  }

  const hourly = r.hourly
  const points = hourly.time.map((t, i) => ({
    time: t,
    temperature2m: hourly.temperature_2m?.[i] ?? null,
    windSpeed10m: hourly.wind_speed_10m?.[i] ?? null,
    windDirection10m: hourly.wind_direction_10m?.[i] ?? null,
    precipitation: hourly.precipitation?.[i] ?? null,
    visibility: hourly.visibility?.[i] ?? null,
    weatherCode: hourly.weather_code?.[i] ?? null,
  }))

  return {
    coordinates: {
      latitude: r.latitude,
      longitude: r.longitude,
    },
    forecast: points,
    rawProvider: {
      timezone: r.timezone,
      timezoneAbbreviation: r.timezone_abbreviation,
      utcOffsetSeconds: r.utc_offset_seconds,
      elevation: r.elevation,
      retrievedAt,
    },
  }
}
