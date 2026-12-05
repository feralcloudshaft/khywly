// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Request, Response, NextFunction } from 'express'
import { freightDataService } from './freightData.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

const ALLOWED_FRESHNESS = ['STATIC', 'HISTORICAL', 'PERIODIC', 'DYNAMIC'] as const
const ALLOWED_VESSEL_CLASS = [
  'HANDYSIZE',
  'HANDYMAX',
  'SUPRAMAX',
  'ULTRAMAX',
  'PANAMAX',
  'KAMSARMAX',
  'POST_PANAMAX',
  'CAPESIZE',
  'NEWCASTLEMAX',
] as const

export const freightDataController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { cargoId, originPortId, destinationPortId, routeId, vesselClass, freshnessType } = req.query

      if (freshnessType && !(ALLOWED_FRESHNESS as readonly string[]).includes(freshnessType as string)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_FILTER',
            message: 'Invalid freshnessType filter',
            field: 'freshnessType',
            expected: ALLOWED_FRESHNESS.join(', '),
          },
        })
      }
      if (vesselClass && !(ALLOWED_VESSEL_CLASS as readonly string[]).includes(vesselClass as string)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_FILTER',
            message: 'Invalid vesselClass filter',
            field: 'vesselClass',
            expected: ALLOWED_VESSEL_CLASS.join(', '),
          },
        })
      }

      const { data, count } = await freightDataService.list({
        cargoId: cargoId as string | undefined,
        originPortId: originPortId as string | undefined,
        destinationPortId: destinationPortId as string | undefined,
        routeId: routeId as string | undefined,
        vesselClass: vesselClass as any,
        freshnessType: freshnessType as any,
      })

      res.json(
        successEnvelope(data, {
          domain: 'freight-data',
          count,
          mvpBoundary:
            'Freight Rate ≠ Commodity Price; Reference Route ≠ Actual AIS Route; Geographic Distance ≠ Actual Sailing Distance; stored freight observations only; canal/strait never assumed; rateUnit explicit',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const record = await freightDataService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('FreightData', id))
      res.json(
        successEnvelope(record, {
          domain: 'freight-data',
          count: 1,
          mvpBoundary:
            'FreightData — per-element provenance; freightRate/currency/rateUnit explicit; observedAt is freight observation time; route context is Reference-level only',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
