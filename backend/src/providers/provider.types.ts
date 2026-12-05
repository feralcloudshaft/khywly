// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Common provider types — shared across all external data provider integrations
// Every provider domain (weather, vessel, market, freight, port congestion)
// uses these base types for consistency.

/**
 * Provider domains supported by NAVIGATE AI.
 * Each domain maps to a specific external data concern.
 */
export enum ProviderDomain {
  WEATHER = 'WEATHER',
  VESSEL = 'VESSEL',
  MARKET = 'MARKET',
  FREIGHT = 'FREIGHT',
  PORT_CONGESTION = 'PORT_CONGESTION',
}

/**
 * Normalized result from any provider fetch.
 * Provider-specific implementations map their raw responses into this structure.
 */
export interface ProviderResult<T> {
  /** Identifier of the provider (e.g., "open-meteo") */
  provider: string
  /** Which domain this result belongs to */
  domain: ProviderDomain
  /** When the provider was fetched (ISO 8601) */
  fetchedAt: string
  /** The mapped/normalized data */
  data: T
  /** Optional provider-specific metadata (timezone, elevation, etc.) */
  metadata?: Record<string, unknown>
}
