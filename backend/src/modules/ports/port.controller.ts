import { Request, Response, NextFunction } from 'express'
import { portService } from './port.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

export const portController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const { data, count } = await portService.list()
      res.json(
        successEnvelope(data, {
          domain: 'port',
          count,
          mvpBoundary: 'MUST + selected NICE where VERIFIED; terminal/berth granularity is FUTURE; all 14 port entities are NEEDS_OFFICIAL_VERIFICATION',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string; const record = await portService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('Port', id))
      res.json(
        successEnvelope(record, {
          domain: 'port',
          count: 1,
          mvpBoundary: 'Port — per-element provenance and Port ≠ Terminal ≠ Berth',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
