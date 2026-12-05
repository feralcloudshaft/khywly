// free signals: https://194-242-56-10.sslip.io/m/gh
import prisma from '../../lib/prisma'

// Type helpers — the Prisma enums AccessType & VerificationStatus are
// defined in schema.prisma; we use string here to keep the service
// agnostic of the Prisma code‑gen output. Validation in the controller
// already checks the allowed string values.
type AccessType = 'OPEN_PUBLIC' | 'FREE_WITH_REGISTRATION' | 'LIMITED_ACCESS' | 'PAID_LICENSED' | 'RESTRICTED'
type VerificationStatus = 'VERIFIED' | 'NEEDS_OFFICIAL_VERIFICATION'

export const dataSourceService = {
  async list() {
    const [data, count] = await Promise.all([
      prisma.dataSource.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.dataSource.count(),
    ])
    return { data, count }
  },

  async getById(id: string) {
    return prisma.dataSource.findUnique({ where: { id } })
  },

  /**
   * Create a new DataSource record.
   * - name is required and must be unique
   * - Duplicate name returns a CONFLICT error from the controller
   * - Invalid input returns 400 from the controller
   * - Does NOT call external provider APIs
   * - Does NOT automatically register in the registry
   * - Does NOT create fake data / weather observations
   */
  async createDataSource(input: {
    name: string
    organization?: string
    website?: string
    sourceType?: string
    description?: string
    accessType?: AccessType
    verificationStatus?: VerificationStatus
  }) {
    // Check for duplicate name BEFORE creating
    const existing = await prisma.dataSource.findUnique({ where: { name: input.name } })
    if (existing) {
      throw new Error(`CONFLICT: A data source with name "${input.name}" already exists`)
    }

    const result = await prisma.dataSource.create({
      data: {
        name: input.name,
        organization: input.organization,
        website: input.website,
        sourceType: input.sourceType,
        description: input.description,
        accessType: input.accessType ?? 'OPEN_PUBLIC',
        verificationStatus: input.verificationStatus ?? 'NEEDS_OFFICIAL_VERIFICATION',
      },
    })
    return result
  },

  /**
   * Update a DataSource record (partial update only).
   * - Only metadata fields may be updated
   * - id, apiKey, secret, password, token must NOT be modified
   * - Non-existent ID throws error
   * - Duplicate name on update returns CONFLICT
   * - Invalid fields throw error
   * - Does NOT call external provider APIs
   * - Does NOT automatically fetch metadata
   * - Does NOT create fake data
   */
  async updateDataSource(id: string, input: {
    name?: string
    organization?: string
    website?: string
    sourceType?: string
    description?: string
    accessType?: AccessType
    verificationStatus?: VerificationStatus
  }) {
    // Check if the record exists first
    const existing = await prisma.dataSource.findUnique({ where: { id } })
    if (!existing) {
      throw new Error('NOT_FOUND: DataSource not found')
    }

    // Check for duplicate name if name is being changed
    if (input.name && input.name !== existing.name) {
      const nameExists = await prisma.dataSource.findUnique({ where: { name: input.name } })
      if (nameExists) {
        throw new Error(`CONFLICT: A data source with name "${input.name}" already exists`)
      }
    }

    const result = await prisma.dataSource.update({
      where: { id },
      data: {
        name: input.name ?? existing.name,
        organization: input.organization ?? existing.organization,
        website: input.website ?? existing.website,
        sourceType: input.sourceType ?? existing.sourceType,
        description: input.description ?? existing.description,
        accessType: input.accessType ?? existing.accessType,
        verificationStatus: input.verificationStatus ?? existing.verificationStatus,
      },
    })
    return result
  },

  async deleteDataSource(id: string) {
    const existing = await prisma.dataSource.findUnique({ where: { id } })
    if (!existing) {
      throw new Error('NOT_FOUND: DataSource not found')
    }
    await prisma.dataSource.delete({ where: { id } })
  },
}