import { Request, Response, NextFunction } from 'express'
import { cargoService } from './cargo.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

export const cargoController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const { data, count } = await cargoService.list()
      res.json(
        successEnvelope(data, {
          domain: 'cargo',
          count,
          mvpBoundary: 'Extensible cargo model — 5 cargo types (Coking Coal, Thermal Coal, Iron Ore, Limestone, Dolomite); Limestone (2521) ≠ Dolomite (2518); ranges are representative demonstration ranges',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string; const record = await cargoService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('Cargo', id))
      res.json(
        successEnvelope(record, {
          domain: 'cargo',
          count: 1,
          mvpBoundary: 'Cargo — per-element provenance and HS chapter scoping',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
