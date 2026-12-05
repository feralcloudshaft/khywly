// Provider architecture barrel export
// Common types, errors, and contracts for all external data providers

export { ProviderDomain, type ProviderResult } from './provider.types'
export { ProviderError, type ProviderErrorCode } from './provider.errors'
export {
  type PersistenceMode,
  type IngestionAdapter,
  type IngestionProvenance,
  type IngestionResult,
} from './ingestion.types'
