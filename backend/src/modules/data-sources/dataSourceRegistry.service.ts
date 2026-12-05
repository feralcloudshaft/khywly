// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// DataSource Registry — reusable resolution layer for DataSource records
// Used by ingestion workflows and provider integrations to resolve provenance anchors.
//
// Rules:
// - Never silently create fake DataSource records
// - Never invent a source as VERIFIED
// - Return clear errors when a required source does not exist
// - Future registration and controlled source creation are separate concerns

import prisma from '../../lib/prisma'
import type { DataSource } from '@prisma/client'

export class DataSourceNotFoundError extends Error {
  constructor(kind: 'id' | 'name', value: string) {
    super(`DataSource not found by ${kind}: "${value}"`)
    this.name = 'DataSourceNotFoundError'
  }
}

export const dataSourceRegistry = {
  /**
   * Resolve an existing DataSource by its unique ID.
   * Returns null if not found — caller decides how to handle.
   */
  async getById(id: string): Promise<DataSource | null> {
    return prisma.dataSource.findUnique({ where: { id } })
  },

  /**
   * Resolve an existing DataSource by its unique name.
   * Returns null if not found — caller decides how to handle.
   */
  async getByName(name: string): Promise<DataSource | null> {
    return prisma.dataSource.findUnique({ where: { name } })
  },

  /**
   * Resolve a DataSource by ID or name (tries ID first, then name).
   * Returns null if not found.
   */
  async resolve(identifier: { id?: string; name?: string }): Promise<DataSource | null> {
    if (identifier.id) {
      const byId = await this.getById(identifier.id)
      if (byId) return byId
    }
    if (identifier.name) {
      return this.getByName(identifier.name)
    }
    return null
  },

  /**
   * Safe lookup that throws DataSourceNotFoundError if not found.
   * Use when a DataSource is required for an operation (e.g., ingestion).
   */
  async requireById(id: string): Promise<DataSource> {
    const ds = await this.getById(id)
    if (!ds) throw new DataSourceNotFoundError('id', id)
    return ds
  },

  /**
   * Safe lookup by name that throws DataSourceNotFoundError if not found.
   * Use when a DataSource is required by name (e.g., provider resolution).
   */
  async requireByName(name: string): Promise<DataSource> {
    const ds = await this.getByName(name)
    if (!ds) throw new DataSourceNotFoundError('name', name)
    return ds
  },
}
