// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Ingestion contract, persistence modes, and provenance types
// These types define the controlled architecture for future data ingestion workflows.
//
// Core principle: PROVIDER FETCH ≠ AUTOMATIC DATABASE RECORD
// Persistence must always be explicit and controlled.

import type { VerificationStatus, AccessType, DataFreshnessType } from '@prisma/client'

// ---------------------------------------------------------------------------
// Persistence modes
// ---------------------------------------------------------------------------

/**
 * Controls whether fetched provider data is written to the database.
 *
 * NONE:
 *   Provider data is returned or processed in-memory.
 *   Nothing is written to the database.
 *
 * EXPLICIT:
 *   A future workflow intentionally requests persistence.
 *   Validation and provenance are required before any write.
 *
 * There is no AUTOMATIC mode. Provider fetch must never silently create records.
 */
export type PersistenceMode = 'NONE' | 'EXPLICIT'

// ---------------------------------------------------------------------------
// Ingestion adapter contract
// ---------------------------------------------------------------------------

/**
 * Generic contract for any ingestion flow.
 * Future providers implement this interface for their specific domain.
 *
 * Flow: Fetch → Validate → Map → Attach Provenance → Decide Persistence
 */
export interface IngestionAdapter<TInput, TOutput> {
  /** Fetch raw data from the external provider */
  fetch(input: TInput): Promise<ProviderResult<TOutput>>
  /** Validate that the provider response has expected structure */
  validate(data: TOutput): void | Promise<void>
  /** Map provider data to a NAVIGATE AI normalized DTO */
  map(data: TOutput): unknown
}

// Re-import for use in the interface above
import type { ProviderResult } from './provider.types'

// ---------------------------------------------------------------------------
// Provenance contract
// ---------------------------------------------------------------------------

/**
 * Provenance metadata for future ingestion persistence.
 * Maps provider metadata to existing DataSource / per-model provenance fields.
 *
 * The DataSource model already defines:
 *   name, organization, website, sourceType, accessType, verificationStatus
 *
 * Each domain model already carries:
 *   dataSourceId, verificationStatus, accessType, freshnessType, observedAt, collectedAt
 *
 * This DTO bridges the gap between a provider fetch and database write.
 * It is NOT automatically applied — it is used when EXPLICIT persistence is chosen.
 */
export interface IngestionProvenance {
  /** DataSource record ID — must exist in the database */
  dataSourceId: string
  /** Provider name for logging/display (e.g., "open-meteo") */
  providerName: string
  /** Verification status — providers default to NEEDS_OFFICIAL_VERIFICATION */
  verificationStatus: VerificationStatus
  /** Access classification */
  accessType: AccessType
  /** How fresh is this data? */
  freshnessType: DataFreshnessType
  /** When was this data observed/produced by the source */
  observedAt?: Date
  /** When was this data fetched by NAVIGATE AI */
  fetchedAt: Date
  /** When was this record persisted to the database */
  persistedAt?: Date
}

/**
 * Result of a validated ingestion that is ready for optional persistence.
 * Carries the mapped data plus full provenance for audit trail.
 */
export interface IngestionResult<T> {
  /** The normalized data ready for persistence */
  data: T
  /** Full provenance chain */
  provenance: IngestionProvenance
  /** Whether this result should be persisted */
  persistenceMode: PersistenceMode
}
