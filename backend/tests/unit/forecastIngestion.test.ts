// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect, beforeEach } from 'vitest'
import {
  validateIngestInput,
  weatherIngestionService,
  IngestionError,
} from '../../src/modules/weather/weatherIngestion.service'
import { fetchHourlyForecast } from '../../src/modules/weather/providers/openMeteo.client'
import prisma from '../../src/lib/prisma'
import { rawHourlyResponse } from '../helpers/fixtures'

const prismaMock = vi.mocked(prisma)

describe('Forecast ingestion — input validation (pure)', () => {
  it('accepts valid coordinates', () => {
    const r = validateIngestInput({ latitude: 13.08, longitude: 80.27 })
    expect(r.valid).toBe(true)
    if (r.valid) {
      expect(r.latitude).toBeCloseTo(13.08)
      expect(r.longitude).toBeCloseTo(80.27)
    }
  })

  it('accepts numeric strings for coordinates', () => {
    const r = validateIngestInput({ latitude: '13.08' as unknown as number, longitude: '80.27' as unknown as number })
    expect(r.valid).toBe(true)
  })

  it('accepts portId as an alternative to coordinates', () => {
    const r = validateIngestInput({ portId: 'port-in-chennai' })
    expect(r.valid).toBe(true)
  })

  it('rejects neither portId nor coordinates', () => {
    const r = validateIngestInput({})
    expect(r.valid).toBe(false)
    if (!r.valid) {
      expect(r.status).toBe(400)
      expect(r.error.code).toBe('MISSING_COORDINATES')
    }
  })

  it('rejects latitude out of range', () => {
    const r = validateIngestInput({ latitude: 95, longitude: 80 })
    expect(r.valid).toBe(false)
    if (!r.valid) expect(r.error.code).toBe('INVALID_COORDINATES')
  })

  it('rejects longitude out of range', () => {
    const r = validateIngestInput({ latitude: 13, longitude: -200 })
    expect(r.valid).toBe(false)
    if (!r.valid) expect(r.error.code).toBe('INVALID_COORDINATES')
  })

  it('rejects invalid persistenceMode', () => {
    const r = validateIngestInput({ latitude: 13, longitude: 80, persistenceMode: 'AUTOMATIC' as any })
    expect(r.valid).toBe(false)
    if (!r.valid) {
      expect(r.status).toBe(400)
      expect(r.error.code).toBe('INVALID_PERSISTENCE_MODE')
      expect(r.error.field).toBe('persistenceMode')
      expect(r.error.expected).toBe('NONE, EXPLICIT')
    }
  })

  it('accepts NONE and EXPLICIT persistence modes', () => {
    expect(validateIngestInput({ latitude: 13, longitude: 80, persistenceMode: 'NONE' }).valid).toBe(true)
    expect(validateIngestInput({ latitude: 13, longitude: 80, persistenceMode: 'EXPLICIT' }).valid).toBe(true)
  })
})

describe('Forecast ingestion — PersistenceMode.NONE writes nothing', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchHourlyForecast).mockResolvedValue(rawHourlyResponse)
  })

  it('returns provider data with persisted=false and no snapshotCount', async () => {
    const result = await weatherIngestionService.ingestForecast({
      latitude: 13.0827,
      longitude: 80.2707,
      persistenceMode: 'NONE',
    })

    expect(result.provider).toBe('open-meteo')
    expect(result.persistenceMode).toBe('NONE')
    expect(result.persisted).toBe(false)
    expect(result.snapshotCount).toBeUndefined()
    expect(result.hourly).toHaveLength(3)
    expect(prismaMock.weatherForecastSnapshot.createMany).not.toHaveBeenCalled()
    expect(prismaMock.weatherObservation.create).not.toHaveBeenCalled()
  })

  it('never writes to weather_observations regardless of mode', async () => {
    await weatherIngestionService.ingestForecast({ latitude: 13, longitude: 80, persistenceMode: 'EXPLICIT' })
    expect(prismaMock.weatherObservation.create).not.toHaveBeenCalled()
    expect(prismaMock.weatherObservation.createMany).not.toHaveBeenCalled()
  })
})

describe('Forecast ingestion — EXPLICIT requires registered DataSource', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchHourlyForecast).mockResolvedValue(rawHourlyResponse)
    prismaMock.dataSource.findUnique.mockResolvedValue(null)
  })

  it('does not persist when DataSource record is missing', async () => {
    const result = await weatherIngestionService.ingestForecast({
      latitude: 13.0827,
      longitude: 80.2707,
      persistenceMode: 'EXPLICIT',
    })

    expect(result.persisted).toBe(false)
    expect(result.persistenceMode).toBe('EXPLICIT')
    expect(result.error).toContain('DataSource "Open-Meteo" not found')
    expect(prismaMock.weatherForecastSnapshot.createMany).not.toHaveBeenCalled()
  })

  it('does not invent a fake DataSource (no create fallback)', async () => {
    await weatherIngestionService.ingestForecast({ latitude: 13, longitude: 80, persistenceMode: 'EXPLICIT' })
    expect(prismaMock.dataSource.create).not.toHaveBeenCalled()
  })

  it('persists snapshot records when DataSource exists', async () => {
    prismaMock.dataSource.findUnique.mockResolvedValue({
      id: 'ds-open-meteo',
      name: 'Open-Meteo',
      organization: 'Open-Meteo',
      website: 'https://open-meteo.com/',
      sourceType: 'Weather Provider',
      description: 'Open-Meteo open weather API',
      accessType: 'OPEN_PUBLIC',
      verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any)
    prismaMock.weatherForecastSnapshot.createMany.mockResolvedValue({ count: 3 })

    const result = await weatherIngestionService.ingestForecast({
      latitude: 13.0827,
      longitude: 80.2707,
      persistenceMode: 'EXPLICIT',
    })

    expect(result.persisted).toBe(true)
    expect(result.snapshotCount).toBe(3)
    expect(prismaMock.weatherForecastSnapshot.createMany).toHaveBeenCalledTimes(1)
    const callArgs = prismaMock.weatherForecastSnapshot.createMany.mock.calls[0][0]
    expect(callArgs.data).toHaveLength(3)
    expect(callArgs.data[0]).toMatchObject({
      latitude: 13.0827,
      longitude: 80.2707,
      providerName: 'open-meteo',
      freshnessType: 'DYNAMIC',
    })
    expect(callArgs.data[0].forecastFor).toBeInstanceOf(Date)
    expect(callArgs.data[0].fetchedAt).toBeInstanceOf(Date)
  })
})

describe('Forecast ingestion — Errors', () => {
  it('IngestionError exposes status + code', () => {
    const err = new IngestionError(404, 'NOT_FOUND', 'Port not found')
    expect(err.name).toBe('IngestionError')
    expect(err.status).toBe(404)
    expect(err.code).toBe('NOT_FOUND')
    expect(err.message).toBe('Port not found')
  })

  it('throws IngestionError when portId does not resolve', async () => {
    vi.clearAllMocks()
    prismaMock.port.findUnique.mockResolvedValue(null)
    await expect(
      weatherIngestionService.ingestForecast({ portId: 'missing-port', persistenceMode: 'NONE' })
    ).rejects.toMatchObject({ code: 'NOT_FOUND', status: 404 })
  })

  it('throws PORT_COORDINATES_UNAVAILABLE when port has no coordinates', async () => {
    vi.clearAllMocks()
    prismaMock.port.findUnique.mockResolvedValue({ id: 'port-no-coords', latitude: null, longitude: null } as any)
    await expect(
      weatherIngestionService.ingestForecast({ portId: 'port-no-coords', persistenceMode: 'NONE' })
    ).rejects.toMatchObject({ code: 'PORT_COORDINATES_UNAVAILABLE', status: 409 })
  })
})
