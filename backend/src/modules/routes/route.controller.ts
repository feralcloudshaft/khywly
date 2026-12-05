import { Request, Response, NextFunction } from 'express'
import { routeService } from './route.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

export const routeController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const { data, count } = await routeService.list()
      res.json(
        successEnvelope(data, {
          domain: 'route',
          count,
          mvpBoundary: 'Reference routes only; Geographic Distance ≠ Sailing Distance; Reference Route ≠ Actual AIS Voyage; canal/strait usage never assumed; no optimization/ML',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string; const record = await routeService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('Route', id))
      res.json(
        successEnvelope(record, {
          domain: 'route',
          count: 1,
          mvpBoundary: 'Route — per-element provenance and reference-only semantics',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
