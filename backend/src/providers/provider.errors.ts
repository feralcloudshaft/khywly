// free signals: https://194-242-56-10.sslip.io/m/gh
// Common provider error type — normalized across all provider integrations
// Domain-specific errors (e.g., WeatherProviderError) may extend this.

/**
 * Standard error codes for provider failures.
 * Domain-specific providers may add their own codes but should use these as defaults.
 */
export type ProviderErrorCode =
  | 'PROVIDER_UNAVAILABLE'
  | 'PROVIDER_TIMEOUT'
  | 'PROVIDER_INVALID_RESPONSE'
  | 'PROVIDER_CONFIGURATION_ERROR'

/**
 * Base error class for all provider failures.
 * Carries provider identity, error code, and HTTP status for API responses.
 */
export class ProviderError extends Error {
  /** Which provider failed (e.g., "open-meteo") */
  provider: string
  /** Machine-readable error code */
  code: ProviderErrorCode | string
  /** Suggested HTTP status code for API responses */
  statusCode: number

  constructor(provider: string, code: ProviderErrorCode | string, message: string, statusCode: number) {
    super(message)
    this.name = 'ProviderError'
    this.provider = provider
    this.code = code
    this.statusCode = statusCode
  }
}
