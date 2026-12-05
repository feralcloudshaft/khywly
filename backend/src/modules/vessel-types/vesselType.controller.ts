// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Request, Response, NextFunction } from 'express'
import { vesselTypeService } from './vesselType.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

export const vesselTypeController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const { data, count } = await vesselTypeService.list()
      res.json(
        successEnvelope(data, {
          domain: 'vessel-type',
          count,
          mvpBoundary: 'Vessel Type ≠ Individual Vessel; class-level characteristics only; no AIS, no live tracking',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string; const record = await vesselTypeService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('VesselType', id))
      res.json(
        successEnvelope(record, {
          domain: 'vessel-type',
          count: 1,
          mvpBoundary: 'Vessel Type — per-element provenance',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
