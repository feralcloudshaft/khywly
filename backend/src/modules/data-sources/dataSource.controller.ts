// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Request, Response, NextFunction } from 'express'
import { dataSourceService } from './dataSource.service'
import { dataSourceUsageService } from './dataSourceUsage.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

// Type helpers — match the service layer so assignability works.
type AccessType = 'OPEN_PUBLIC' | 'FREE_WITH_REGISTRATION' | 'LIMITED_ACCESS' | 'PAID_LICENSED' | 'RESTRICTED'
type VerificationStatus = 'VERIFIED' | 'NEEDS_OFFICIAL_VERIFICATION'

export const dataSourceController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const { data, count } = await dataSourceService.list()
      res.json(
        successEnvelope(data, {
          domain: 'data-source',
          count,
          mvpBoundary: 'DataSource catalog — Phase 1 source research (Parts 2-4)',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id: string = req.params.id as string
      const record = await dataSourceService.getById(id)
      if (!record) {
        return res.status(404).json(notFoundEnvelope('DataSource', id))
      }
      res.json(
        successEnvelope(record, {
          domain: 'data-source',
          count: 1,
          mvpBoundary: 'DataSource catalog',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      // Import validation inline
      const { validateDataSourceCreateInput } = await import('./dataSource.validation')
      const validation = validateDataSourceCreateInput(req.body)
      if (!validation.valid) {
        return res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: validation.error.message,
            field: validation.error.field,
            expected: validation.error.expected,
          },
        })
      }

      try {
        const created = await dataSourceService.createDataSource({
          name: validation.name,
          organization: validation.organization,
          website: validation.website,
          sourceType: validation.sourceType,
          description: validation.description,
          accessType: validation.accessType,
          verificationStatus: validation.verificationStatus,
        })

        res.status(201).json(
          successEnvelope(created, {
            domain: 'data-source',
            count: 1,
            mvpBoundary: 'DataSource created — provider metadata only. No credentials or API keys are stored or returned.',
          })
        )
      } catch (serviceError: any) {
        if (serviceError.message?.startsWith('CONFLICT')) {
          return res.status(409).json({
            error: {
              code: 'CONFLICT',
              message: serviceError.message,
            },
          })
        }
        if (serviceError.message?.startsWith('NOT_FOUND')) {
          const safeId: string = req.params.id as string || 'unknown'
          return res.status(404).json(
            notFoundEnvelope('DataSource', safeId)
          )
        }
        throw serviceError
      }
    } catch (err) {
      next(err)
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      // Import validation inline
      const { validateDataSourceUpdateInput } = await import('./dataSource.validation')
      const validation = validateDataSourceUpdateInput(req.body)
      if (!validation.valid) {
        return res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: validation.error.message,
            field: validation.error.field,
            expected: validation.error.expected,
          },
        })
      }

      try {
        const updated = await dataSourceService.updateDataSource(
          req.params.id as string,
          {
            name: validation.name,
            organization: validation.organization,
            website: validation.website,
            sourceType: validation.sourceType,
            description: validation.description,
            accessType: validation.accessType,
            verificationStatus: validation.verificationStatus,
          }
        )

        res.json(
          successEnvelope(updated, {
            domain: 'data-source',
            count: 1,
            mvpBoundary: 'DataSource updated — provider metadata only. No credentials or API keys are modified or returned.',
          })
        )
      } catch (serviceError: any) {
        if (serviceError.message?.startsWith('CONFLICT')) {
          return res.status(409).json({
            error: {
              code: 'CONFLICT',
              message: serviceError.message,
            },
          })
        }
        if (serviceError.message?.startsWith('NOT_FOUND')) {
          return res.status(404).json(
            notFoundEnvelope('DataSource', req.params.id as string)
          )
        }
        throw serviceError
      }
    } catch (err) {
      next(err)
    }
  },

  async getUsage(req: Request, res: Response, next: NextFunction) {
    try {
      const id: string = req.params.id as string

      const dsExists = await dataSourceUsageService.exists(id)
      if (!dsExists) {
        return res.status(404).json(notFoundEnvelope('DataSource', id))
      }

      const usage = await dataSourceUsageService.getUsageSummary(id)
      res.json(
        successEnvelope(usage, {
          domain: 'data-source',
          count: 1,
          mvpBoundary: 'DataSource usage analysis — READ ONLY. No database writes.',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id: string = req.params.id as string

      const dsExists = await dataSourceUsageService.exists(id)
      if (!dsExists) {
        return res.status(404).json(notFoundEnvelope('DataSource', id))
      }

      const usage = await dataSourceUsageService.getUsageSummary(id)
      if (usage.isInUse) {
        return res.status(409).json({
          success: false,
          error: {
            code: 'DATA_SOURCE_IN_USE',
            message: 'Data source cannot be deleted because it is referenced by existing records.',
          },
        })
      }

      try {
        await dataSourceService.deleteDataSource(id)
        res.status(204).send()
      } catch (serviceError: any) {
        if (serviceError.message?.startsWith('NOT_FOUND')) {
          return res.status(404).json(notFoundEnvelope('DataSource', id))
        }
        throw serviceError
      }
    } catch (err) {
      next(err)
    }
  },
}