// Weather Forecast Snapshot Retrieval Service
//
// READ-ONLY service for retrieving persisted forecast snapshots.
//
// CRITICAL:
// - NEVER calls Open-Meteo or any provider
// - NEVER persists, updates, or deletes records
// - NEVER generates synthetic weather values
// - Forecast ≠ Observation
// - Only reads from weather_forecast_snapshots

import prisma from '../../lib/prisma'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ForecastSnapshotFilters {
  portId?: string
  dataSourceId?: string
  from?: string
  to?: string
}

export interface LatestForecastFilters {
  portId?: string
  dataSourceId?: string
}

// ---------------------------------------------------------------------------
// Date validation
// ---------------------------------------------------------------------------

function isValidISODate(str: unknown): str is string {
  if (typeof str !== 'string') return false
  const parsed = new Date(str)
  return !isNaN(parsed.getTime()) && str.trim() !== ''
}

export function validateDateFilter(value: unknown, fieldName: string): string | null {
  if (value === undefined || value === null) return null
  if (!isValidISODate(value)) {
    return `${fieldName} must be a valid ISO-compatible date`
  }
  return null
}

// ---------------------------------------------------------------------------
// Service
// ---------------------------------------------------------------------------

export const weatherForecastRetrievalService = {
  /**
   * List forecast snapshots with optional filters.
   * Filters: portId, dataSourceId, from, to (applied to forecastFor).
   * Returns empty array if no records match — never returns 404 for an empty list.
   */
  async list(filters: ForecastSnapshotFilters) {
    const where: Record<string, unknown> = {}

    if (filters.portId) where.portId = filters.portId
    if (filters.dataSourceId) where.dataSourceId = filters.dataSourceId

    // from/to filters apply to forecastFor
    if (filters.from || filters.to) {
      const forecastForClause: Record<string, unknown> = {}

      if (filters.from) {
        const error = validateDateFilter(filters.from, 'from')
        if (error) throw new InvalidFilterError('from', error)
        forecastForClause['gte'] = new Date(filters.from)
      }
      if (filters.to) {
        const error = validateDateFilter(filters.to, 'to')
        if (error) throw new InvalidFilterError('to', error)
        forecastForClause['lte'] = new Date(filters.to)
      }

      if (filters.from && filters.to) {
        const from = new Date(filters.from as string)
        const to = new Date(filters.to as string)
        if (from > to) {
          throw new InvalidFilterError('from', 'from must be less than or equal to to')
        }
      }

      where.forecastFor = forecastForClause
    }

    const [data, count] = await Promise.all([
      prisma.weatherForecastSnapshot.findMany({
        where,
        orderBy: [{ fetchedAt: 'desc' as const }, { forecastFor: 'asc' as const }],
        include: { port: true, dataSource: true },
      }),
      prisma.weatherForecastSnapshot.count({ where }),
    ])

    return { data, count }
  },

  /**
   * Get a single forecast snapshot by ID.
   * Returns null if not found.
   */
  async getById(id: string) {
    return prisma.weatherForecastSnapshot.findUnique({
      where: { id },
      include: { port: true, dataSource: true },
    })
  },

  /**
   * Get the latest forecast snapshot set.
   *
   * Retrieval rule:
   * 1. Apply filters (portId, dataSourceId) to narrow the context.
   * 2. Find the maximum fetchedAt matching the filters — this identifies
   *    the most recently fetched forecast dataset.
   * 3. Return all WeatherForecastSnapshot records matching that fetchedAt
   *    and context, ordered by forecastFor ascending.
   *
   * Note: fetchedAt determines which forecast dataset is newer.
   * forecastFor != fetchedAt — forecastFor is the time the forecast predicts,
   * while fetchedAt is when NAVIGATE AI retrieved the dataset.
   *
   * Returns empty array if no records exist.
   */
  async getLatest(filters: LatestForecastFilters) {
    const where: Record<string, unknown> = {}
    if (filters.portId) where.portId = filters.portId
    if (filters.dataSourceId) where.dataSourceId = filters.dataSourceId

    // Find the most recent fetchedAt matching the filters
    const latestGroup = await prisma.weatherForecastSnapshot.findFirst({
      where,
      orderBy: { fetchedAt: 'desc' as const },
      select: { fetchedAt: true },
    })

    if (!latestGroup) {
      return { data: [], count: 0 }
    }

    const data = await prisma.weatherForecastSnapshot.findMany({
      where: {
        ...where,
        fetchedAt: latestGroup.fetchedAt,
      },
      orderBy: { forecastFor: 'asc' as const },
      include: { port: true, dataSource: true },
    })

    return { data, count: data.length }
  },
}

// ---------------------------------------------------------------------------
// Domain error
// ---------------------------------------------------------------------------

export class InvalidFilterError extends Error {
  field: string
  constructor(field: string, message: string) {
    super(message)
    this.name = 'InvalidFilterError'
    this.field = field
  }
}

export class SnapshotNotFoundError extends Error {
  constructor(id: string) {
    super('Weather forecast snapshot not found')
    this.name = 'SnapshotNotFoundError'
  }
}
