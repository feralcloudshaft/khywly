// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Common response envelope per Phase 2A API Architecture
// data + metadata + provenance + confidence + limitations

export interface Provenance {
  sourceName?: string | null
  organization?: string | null
  website?: string | null
  verificationStatus: string
  accessType: string
  freshnessType: string
  observationDate?: string | null
  collectedAt?: string
}

export interface Meta {
  domain: string
  count: number
  mvpBoundary: string
}

export function successEnvelope<T>(data: T, meta: Meta, options?: { provenance?: Provenance[]; limitations?: string[] }) {
  return {
    data,
    meta,
    provenance: options?.provenance ?? [],
    confidence: {
      overall: 'Contextual — see per-element verificationStatus and limitations',
      note: 'VERIFIED = official source directly supports claim; NEEDS_OFFICIAL_VERIFICATION = requires primary source confirmation before production use',
    },
    limitations: options?.limitations ?? [
      'Physical property ranges are representative demonstration ranges — not shipment-specific; actual values depend on mine/source/grade/particle size/moisture/supplier/shipment',
      'HS sub-heading requires country-specific validation (e.g., 2518.10/2518.20 for dolomite, 2521.10/2521.90 for limestone)',
      'Reference routes are decision support, not guaranteed optimal',
      'All 14 port entities are NEEDS_OFFICIAL_VERIFICATION until primary source confirmed',
    ],
  }
}

export function notFoundEnvelope(resource: string, id: string) {
  return {
    error: {
      code: 'NOT_FOUND',
      message: `${resource} not found`,
      id,
      mvpBoundary: 'MUST + selected NICE where VERIFIED and OPEN/PUBLIC or FREE_WITH_REGISTRATION',
    },
  }
}
