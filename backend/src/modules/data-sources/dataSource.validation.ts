const allowedAccessTypes = [
  'OPEN_PUBLIC',
  'FREE_WITH_REGISTRATION',
  'LIMITED_ACCESS',
  'PAID_LICENSED',
  'RESTRICTED',
] as const

const allowedVerificationStatuses = [
  'VERIFIED',
  'NEEDS_OFFICIAL_VERIFICATION',
] as const

export function validateAccessType(value: unknown): value is (typeof allowedAccessTypes)[number] {
  return typeof value === 'string' && allowedAccessTypes.includes(value as any)
}

export function validateVerificationStatus(value: unknown): value is (typeof allowedVerificationStatuses)[number] {
  return typeof value === 'string' && allowedVerificationStatuses.includes(value as any)
}

export function validateDataSourceCreateInput(input: unknown): {
  valid: true
  name: string
  organization?: string
  website?: string
  sourceType?: string
  description?: string
  accessType?: (typeof allowedAccessTypes)[number]
  verificationStatus?: (typeof allowedVerificationStatuses)[number]
} | {
  valid: false
  status: number
  error: { code: string; message: string; field?: string; expected?: string }
} {
  if (typeof input !== 'object' || input === null) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Input must be a valid JSON object',
        field: 'body',
      },
    }
  }

  const { name, organization, website, sourceType, description, accessType, verificationStatus } = input as {
    name?: unknown
    organization?: unknown
    website?: unknown
    sourceType?: unknown
    description?: unknown
    accessType?: unknown
    verificationStatus?: unknown
  }

  // Validate name (required, string, non-empty)
  if (typeof name !== 'string' || name.trim() === '') {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'name is required and must be a non-empty string',
        field: 'name',
        expected: 'a non-empty string',
      },
    }
  }

  // Validate accessType if provided
  if (accessType !== undefined && !validateAccessType(accessType)) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'accessType must be one of: OPEN_PUBLIC, FREE_WITH_REGISTRATION, LIMITED_ACCESS, PAID_LICENSED, RESTRICTED',
        field: 'accessType',
        expected: 'OPEN_PUBLIC, FREE_WITH_REGISTRATION, LIMITED_ACCESS, PAID_LICENSED, RESTRICTED',
      },
    }
  }

  // Validate verificationStatus if provided
  if (verificationStatus !== undefined && !validateVerificationStatus(verificationStatus)) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'verificationStatus must be one of: VERIFIED, NEEDS_OFFICIAL_VERIFICATION',
        field: 'verificationStatus',
        expected: 'VERIFIED, NEEDS_OFFICIAL_VERIFICATION',
      },
    }
  }

  // name is the only truly required field; everything else is optional per the Prisma model
  return {
    valid: true,
    name: name.trim(),
    organization: typeof organization === 'string' ? organization.trim() : undefined,
    website: typeof website === 'string' ? website.trim() : undefined,
    sourceType: typeof sourceType === 'string' ? sourceType.trim() : undefined,
    description: typeof description === 'string' ? description.trim() : undefined,
    accessType,
    verificationStatus,
  }
}

export function validateDataSourceUpdateInput(input: unknown): {
  valid: true
  name?: string
  organization?: string
  website?: string
  sourceType?: string
  description?: string
  accessType?: (typeof allowedAccessTypes)[number]
  verificationStatus?: (typeof allowedVerificationStatuses)[number]
} | {
  valid: false
  status: number
  error: { code: string; message: string; field?: string; expected?: string }
} {
  if (typeof input !== 'object' || input === null) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Input must be a valid JSON object',
        field: 'body',
      },
    }
  }

  const { name, organization, website, sourceType, description, accessType, verificationStatus } = input as {
    name?: unknown
    organization?: unknown
    website?: unknown
    sourceType?: unknown
    description?: unknown
    accessType?: unknown
    verificationStatus?: unknown
  }

  // If name is provided, validate it
  if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'name must be a non-empty string if provided',
        field: 'name',
        expected: 'a non-empty string',
      },
    }
  }

  // Validate accessType if provided
  if (accessType !== undefined && !validateAccessType(accessType)) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'accessType must be one of: OPEN_PUBLIC, FREE_WITH_REGISTRATION, LIMITED_ACCESS, PAID_LICENSED, RESTRICTED',
        field: 'accessType',
        expected: 'OPEN_PUBLIC, FREE_WITH_REGISTRATION, LIMITED_ACCESS, PAID_LICENSED, RESTRICTED',
      },
    }
  }

  // Validate verificationStatus if provided
  if (verificationStatus !== undefined && !validateVerificationStatus(verificationStatus)) {
    return {
      valid: false,
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'verificationStatus must be one of: VERIFIED, NEEDS_OFFICIAL_VERIFICATION',
        field: 'verificationStatus',
        expected: 'VERIFIED, NEEDS_OFFICIAL_VERIFICATION',
      },
    }
  }

  // Whitelist: only these fields are allowed for update
  const allowedUpdateFields = new Set([
    'name',
    'organization',
    'website',
    'sourceType',
    'description',
    'accessType',
    'verificationStatus',
  ])

  for (const key of Object.keys(input as Record<string, unknown>)) {
    if (!allowedUpdateFields.has(key)) {
      return {
        valid: false,
        status: 400,
        error: {
          code: 'VALIDATION_ERROR',
          message: `Updating '${key}' is not supported`,
          field: key,
        },
      }
    }
  }

  return {
    valid: true,
    name: name !== undefined ? name.trim() : undefined,
    organization: typeof organization === 'string' ? organization.trim() : undefined,
    website: typeof website === 'string' ? website.trim() : undefined,
    sourceType: typeof sourceType === 'string' ? sourceType.trim() : undefined,
    description: typeof description === 'string' ? description.trim() : undefined,
    accessType,
    verificationStatus,
  }
}