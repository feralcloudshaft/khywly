// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { env } from '../../../config/env'
import { ProviderError } from '../../../providers/provider.errors'

const DEFAULT_TIMEOUT_MS = 8000

/**
 * Weather-specific provider error.
 * Extends the common ProviderError for the weather domain.
 * Maintains backward compatibility with existing controller error handling
 * (instanceof WeatherProviderError, err.status for HTTP status).
 */
export class WeatherProviderError extends ProviderError {
  constructor(code: string, message: string, status: number) {
    super('open-meteo', code, message, status)
    this.name = 'WeatherProviderError'
  }

  /** Backward-compatible alias — existing controllers use err.status */
  get status(): number {
    return this.statusCode
  }
}

function buildUrl(path: string, params: Record<string, string | number | undefined>): string {
  const base = env.openMeteoBaseUrl
  const url = new URL(`${base}${path}`)
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v))
  }
  return url.toString()
}

async function fetchWithTimeout(url: string, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: controller.signal })
    return res
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new WeatherProviderError('WEATHER_PROVIDER_TIMEOUT', 'Weather provider request timed out', 504)
    }
    throw new WeatherProviderError('WEATHER_PROVIDER_UNAVAILABLE', 'Weather provider unavailable', 502)
  } finally {
    clearTimeout(timer)
  }
}

export async function fetchCurrentWeather(latitude: number, longitude: number): Promise<unknown> {
  const url = buildUrl('/v1/forecast', {
    latitude,
    longitude,
    current: 'temperature_2m,wind_speed_10m,wind_direction_10m,precipitation,weather_code',
    timezone: 'auto',
  })

  const res = await fetchWithTimeout(url)

  if (!res.ok) {
    throw new WeatherProviderError(
      'WEATHER_PROVIDER_UNAVAILABLE',
      `Weather provider returned ${res.status}`,
      502
    )
  }

  let json: unknown
  try {
    json = await res.json()
  } catch {
    throw new WeatherProviderError('WEATHER_PROVIDER_INVALID_RESPONSE', 'Invalid weather provider response', 502)
  }

  return json
}

export async function fetchHourlyForecast(
  latitude: number,
  longitude: number,
  forecastDays?: number
): Promise<unknown> {
  const params: Record<string, string | number | undefined> = {
    latitude,
    longitude,
    hourly: 'temperature_2m,wind_speed_10m,wind_direction_10m,precipitation,visibility,weather_code',
    timezone: 'auto',
  }
  if (forecastDays !== undefined) params.forecast_days = forecastDays

  const url = buildUrl('/v1/forecast', params)
  const res = await fetchWithTimeout(url)

  if (!res.ok) {
    throw new WeatherProviderError(
      'WEATHER_PROVIDER_UNAVAILABLE',
      `Weather provider returned ${res.status}`,
      502
    )
  }

  let json: unknown
  try {
    json = await res.json()
  } catch {
    throw new WeatherProviderError('WEATHER_PROVIDER_INVALID_RESPONSE', 'Invalid weather provider response', 502)
  }

  return json
}
