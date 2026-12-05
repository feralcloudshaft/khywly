// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Types for Open-Meteo provider responses — only fields actually used in Batch 4A
// Current and hourly forecast. Do not add unused fields.

export interface OpenMeteoCurrentWeather {
  time: string // ISO timestamp from provider, e.g., "2026-09-02T10:00"
  temperature_2m: number | null
  wind_speed_10m: number | null
  wind_direction_10m: number | null
  precipitation: number | null
  weather_code: number | null
}

export interface OpenMeteoCurrentResponse {
  latitude: number
  longitude: number
  generationtime_ms?: number
  utc_offset_seconds?: number
  timezone?: string
  timezone_abbreviation?: string
  elevation?: number
  current_units?: Record<string, string>
  current?: OpenMeteoCurrentWeather
}

export interface OpenMeteoHourly {
  time: string[] // array of ISO timestamps
  temperature_2m?: (number | null)[]
  wind_speed_10m?: (number | null)[]
  wind_direction_10m?: (number | null)[]
  precipitation?: (number | null)[]
  visibility?: (number | null)[]
  weather_code?: (number | null)[]
}

export interface OpenMeteoHourlyResponse {
  latitude: number
  longitude: number
  generationtime_ms?: number
  utc_offset_seconds?: number
  timezone?: string
  timezone_abbreviation?: string
  elevation?: number
  hourly_units?: Record<string, string>
  hourly?: OpenMeteoHourly
}

export interface CurrentWeatherMapped {
  coordinates: {
    latitude: number
    longitude: number
  }
  current: {
    temperature2m: number | null
    windSpeed10m: number | null
    windDirection10m: number | null
    precipitation: number | null
    weatherCode: number | null
    observedAt: string // provider time as ISO string
  }
  rawProvider: {
    timezone?: string
    timezoneAbbreviation?: string
    utcOffsetSeconds?: number
    elevation?: number
    retrievedAt: string // when Navigation AI requested the provider
  }
}

export interface HourlyForecastPoint {
  time: string
  temperature2m: number | null
  windSpeed10m: number | null
  windDirection10m: number | null
  precipitation: number | null
  visibility: number | null
  weatherCode: number | null
}

export interface HourlyForecastMapped {
  coordinates: {
    latitude: number
    longitude: number
  }
  forecast: HourlyForecastPoint[]
  rawProvider: {
    timezone?: string
    timezoneAbbreviation?: string
    utcOffsetSeconds?: number
    elevation?: number
    retrievedAt: string
  }
}
