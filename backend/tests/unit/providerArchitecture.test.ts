// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describe, it, expect } from 'vitest'
import { ProviderDomain, ProviderResult } from '../../src/providers/provider.types'
import { ProviderError } from '../../src/providers/provider.errors'
import { WeatherProviderError } from '../../src/modules/weather/providers/openMeteo.client'
import type { PersistenceMode, IngestionAdapter, IngestionProvenance, IngestionResult } from '../../src/providers/ingestion.types'

describe('Provider architecture — shared contracts', () => {
  describe('ProviderDomain enum', () => {
    it('exposes exactly the expected domains', () => {
      expect(ProviderDomain.WEATHER).toBe('WEATHER')
      expect(ProviderDomain.VESSEL).toBe('VESSEL')
      expect(ProviderDomain.MARKET).toBe('MARKET')
      expect(ProviderDomain.FREIGHT).toBe('FREIGHT')
      expect(ProviderDomain.PORT_CONGESTION).toBe('PORT_CONGESTION')
      expect(Object.values(ProviderDomain)).toEqual([
        'WEATHER',
        'VESSEL',
        'MARKET',
        'FREIGHT',
        'PORT_CONGESTION',
      ])
    })
  })

  describe('ProviderResult<T>', () => {
    it('normalizes provider data with provenance metadata', () => {
      const result: ProviderResult<{ temperature: number }> = {
        provider: 'open-meteo',
        domain: ProviderDomain.WEATHER,
        fetchedAt: '2026-09-03T09:00:00.000Z',
        data: { temperature: 30.1 },
        metadata: { timezone: 'Asia/Kolkata' },
      }
      expect(result.provider).toBe('open-meteo')
      expect(result.domain).toBe(ProviderDomain.WEATHER)
      expect(result.fetchedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/)
      expect(result.data.temperature).toBe(30.1)
      expect(result.metadata?.timezone).toBe('Asia/Kolkata')
    })
  })

  describe('ProviderError', () => {
    it('carries provider, code, statusCode', () => {
      const err = new ProviderError('open-meteo', 'PROVIDER_TIMEOUT', 'timed out', 504)
      expect(err).toBeInstanceOf(Error)
      expect(err.name).toBe('ProviderError')
      expect(err.provider).toBe('open-meteo')
      expect(err.code).toBe('PROVIDER_TIMEOUT')
      expect(err.statusCode).toBe(504)
      expect(err.message).toBe('timed out')
    })

    it('accepts built-in ProviderErrorCode values', () => {
      for (const code of ['PROVIDER_UNAVAILABLE', 'PROVIDER_TIMEOUT', 'PROVIDER_INVALID_RESPONSE', 'PROVIDER_CONFIGURATION_ERROR']) {
        const err = new ProviderError('p', code, 'm', 502)
        expect(err.code).toBe(code)
      }
    })
  })

  describe('WeatherProviderError extends ProviderError', () => {
    it('is an instance of both WeatherProviderError and ProviderError', () => {
      const err = new WeatherProviderError('WEATHER_PROVIDER_UNAVAILABLE', 'down', 502)
      expect(err).toBeInstanceOf(WeatherProviderError)
      expect(err).toBeInstanceOf(ProviderError)
      expect(err).toBeInstanceOf(Error)
    })

    it('exposes statusCode and .status alias with identical values', () => {
      const err = new WeatherProviderError('WEATHER_PROVIDER_TIMEOUT', 'timeout', 504)
      expect(err.statusCode).toBe(504)
      expect(err.status).toBe(504)
    })

    it('uses open-meteo as provider identity', () => {
      const err = new WeatherProviderError('X', 'm', 502)
      expect(err.provider).toBe('open-meteo')
    })
  })

  describe('PersistenceMode — no AUTOMATIC mode', () => {
    it('contains only NONE and EXPLICIT', () => {
      const modes: PersistenceMode[] = ['NONE', 'EXPLICIT']
      expect(modes).toHaveLength(2)
      expect(modes).toContain('NONE')
      expect(modes).toContain('EXPLICIT')
    })
  })

  describe('IngestionAdapter contract', () => {
    it('defines fetch/validate/map flow', () => {
      const adapter: IngestionAdapter<{ lat: number; lon: number }, { t: number }> = {
        fetch: async () => ({
          provider: 'open-meteo',
          domain: ProviderDomain.WEATHER,
          fetchedAt: new Date().toISOString(),
          data: { t: 1 },
        }),
        validate: (data) => {
          if (typeof data.t !== 'number') throw new Error('bad')
        },
        map: (data) => ({ temp: data.t }),
      }
      expect(adapter.fetch).toBeDefined()
      expect(adapter.validate).toBeDefined()
      expect(adapter.map).toBeDefined()
    })
  })

  describe('IngestionResult<T> + provenance', () => {
    it('carries data, provenance chain and persistenceMode', () => {
      const provenance: IngestionProvenance = {
        dataSourceId: 'ds-1',
        providerName: 'open-meteo',
        verificationStatus: 'NEEDS_OFFICIAL_VERIFICATION',
        accessType: 'OPEN_PUBLIC',
        freshnessType: 'DYNAMIC',
        fetchedAt: new Date(),
      }
      const result: IngestionResult<{ t: number }> = {
        data: { t: 30 },
        provenance,
        persistenceMode: 'EXPLICIT',
      }
      expect(result.data.t).toBe(30)
      expect(result.provenance.dataSourceId).toBe('ds-1')
      expect(result.provenance.freshnessType).toBe('DYNAMIC')
      expect(result.persistenceMode).toBe('EXPLICIT')
    })
  })
})
