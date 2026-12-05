// Static test fixtures — raw provider payloads and mock DB records.
// No external data is fetched at test time; these mimic Open-Meteo contracts.

export const rawCurrentResponse = {
  latitude: 13.0827,
  longitude: 80.2707,
  generationtime_ms: 0.5,
  utc_offset_seconds: 19800,
  timezone: 'Asia/Kolkata',
  timezone_abbreviation: 'IST',
  elevation: 6.0,
  current_units: {
    time: 'iso8601',
    temperature_2m: '°C',
    wind_speed_10m: 'km/h',
    wind_direction_10m: '°',
    precipitation: 'mm',
    weather_code: 'wmo code',
  },
  current: {
    time: '2026-09-03T10:00',
    temperature_2m: 30.1,
    wind_speed_10m: 14.5,
    wind_direction_10m: 210,
    precipitation: 0.0,
    weather_code: 1,
  },
}

export const rawHourlyResponse = {
  latitude: 13.0827,
  longitude: 80.2707,
  generationtime_ms: 0.4,
  utc_offset_seconds: 19800,
  timezone: 'Asia/Kolkata',
  timezone_abbreviation: 'IST',
  elevation: 6.0,
  hourly_units: {
    time: 'iso8601',
    temperature_2m: '°C',
    wind_speed_10m: 'km/h',
    wind_direction_10m: '°',
    precipitation: 'mm',
    visibility: 'm',
    weather_code: 'wmo code',
  },
  hourly: {
    time: ['2026-09-03T10:00', '2026-09-03T11:00', '2026-09-03T12:00'],
    temperature_2m: [30.1, 30.6, 31.2],
    wind_speed_10m: [14.5, 15.2, 12.8],
    wind_direction_10m: [210, 215, 220],
    precipitation: [0.0, 0.2, 0.0],
    visibility: [10000, 9000, 10000],
    weather_code: [1, 3, 1],
  },
}

export const portWithCoordinates = {
  id: 'port-in-chennai',
  name: 'Chennai Port',
  unlocode: 'INMAA',
  latitude: 13.0827,
  longitude: 80.2707,
  dataSourceId: null,
  verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
  accessType: 'OPEN_PUBLIC',
  createdAt: new Date('2026-09-01T00:00:00Z'),
  updatedAt: new Date('2026-09-01T00:00:00Z'),
}

export const portWithoutCoordinates = {
  id: 'port-no-coords',
  name: 'Unverified Port',
  unlocode: 'INXXX',
  latitude: null,
  longitude: null,
  dataSourceId: null,
  verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
  accessType: 'OPEN_PUBLIC',
  createdAt: new Date('2026-09-01T00:00:00Z'),
  updatedAt: new Date('2026-09-01T00:00:00Z'),
}

export const openMeteoDataSource = {
  id: 'ds-open-meteo',
  name: 'Open-Meteo',
  organization: 'Open-Meteo',
  website: 'https://open-meteo.com/',
  sourceType: 'Weather Provider',
  description: 'Open-Meteo open weather API',
  accessType: 'OPEN_PUBLIC',
  verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
  createdAt: new Date('2026-09-01T00:00:00Z'),
  updatedAt: new Date('2026-09-01T00:00:00Z'),
}

export const forecastSnapshotRecord = {
  id: 'snap-1',
  portId: 'port-in-chennai',
  latitude: 13.0827,
  longitude: 80.2707,
  forecastFor: new Date('2026-09-03T10:00Z'),
  fetchedAt: new Date('2026-09-03T09:00Z'),
  temperature: 30.1,
  windSpeed: 14.5,
  windDirection: 210,
  precipitation: 0.0,
  visibility: 10000,
  weatherCode: 1,
  providerName: 'open-meteo',
  dataSourceId: 'ds-open-meteo',
  verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
  accessType: 'OPEN_PUBLIC',
  freshnessType: 'DYNAMIC',
  createdAt: new Date('2026-09-03T09:00Z'),
  port: portWithCoordinates,
  dataSource: openMeteoDataSource,
}
