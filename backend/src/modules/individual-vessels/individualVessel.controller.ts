import { Request, Response, NextFunction } from 'express'
import { individualVesselService } from './individualVessel.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

const ALLOWED_VERIFICATION = ['VERIFIED', 'NEEDS_OFFICIAL_VERIFICATION'] as const

export const individualVesselController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { vesselTypeId, verificationStatus } = req.query

      if (verificationStatus && !(ALLOWED_VERIFICATION as readonly string[]).includes(verificationStatus as string)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_FILTER',
            message: 'Invalid verificationStatus filter',
            field: 'verificationStatus',
            expected: ALLOWED_VERIFICATION.join(', '),
          },
        })
      }

      const { data, count } = await individualVesselService.list({
        vesselTypeId: vesselTypeId as string | undefined,
        verificationStatus: verificationStatus as 'VERIFIED' | 'NEEDS_OFFICIAL_VERIFICATION' | undefined,
      })

      res.json(
        successEnvelope(data, {
          domain: 'individual-vessel',
          count,
          mvpBoundary:
            'Individual Vessel ≠ Vessel Type; no AIS integration, no live tracking, no live position data; records require valid provenance when added; vesselType relation is Vessel Type class-level only',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const record = await individualVesselService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('IndividualVessel', id))
      res.json(
        successEnvelope(record, {
          domain: 'individual-vessel',
          count: 1,
          mvpBoundary:
            'Individual Vessel — per-element provenance; Individual Vessel ≠ Vessel Type; IMO/MMSI optional without source/time context',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
