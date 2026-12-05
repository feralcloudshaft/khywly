// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Request, Response, NextFunction } from 'express'
import { portCongestionService } from './portCongestion.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

const ALLOWED_FRESHNESS = ['STATIC', 'HISTORICAL', 'PERIODIC', 'DYNAMIC'] as const
const ALLOWED_CONGESTION = ['LOW', 'MODERATE', 'HIGH', 'UNKNOWN'] as const

export const portCongestionController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { portId, congestionLevel, freshnessType } = req.query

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
      if (congestionLevel && !(ALLOWED_CONGESTION as readonly string[]).includes(congestionLevel as string)) {
        return res.status(400).json({
          error: {
            code: 'INVALID_FILTER',
            message: 'Invalid congestionLevel filter',
            field: 'congestionLevel',
            expected: ALLOWED_CONGESTION.join(', '),
          },
        })
      }

      const { data, count } = await portCongestionService.list({
        portId: portId as string | undefined,
        congestionLevel: congestionLevel as any,
        freshnessType: freshnessType as any,
      })

      res.json(
        successEnvelope(data, {
          domain: 'port-congestion',
          count,
          mvpBoundary:
            'Stored observations only; Port Congestion Observation ≠ Live Port Status; Historical congestion ≠ Real-time berth availability; no live vessel queues, no AIS congestion calculations; UNKNOWN remains meaningful, not converted to LOW or HIGH',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const record = await portCongestionService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('PortCongestionObservation', id))
      res.json(
        successEnvelope(record, {
          domain: 'port-congestion',
          count: 1,
          mvpBoundary:
            'PortCongestionObservation — per-element provenance; observedAt is condition observation time, createdAt is DB creation time; congestionLevel enum with UNKNOWN preserved',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
