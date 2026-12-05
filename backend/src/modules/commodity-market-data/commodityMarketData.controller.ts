// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Request, Response, NextFunction } from 'express'
import { commodityMarketDataService } from './commodityMarketData.service'
import { successEnvelope, notFoundEnvelope } from '../../utils/response'

const ALLOWED_VERIFICATION = ['VERIFIED', 'NEEDS_OFFICIAL_VERIFICATION'] as const
const ALLOWED_FRESHNESS = ['STATIC', 'HISTORICAL', 'PERIODIC', 'DYNAMIC'] as const

export const commodityMarketDataController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { cargoId, verificationStatus, freshnessType } = req.query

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

      const { data, count } = await commodityMarketDataService.list({
        cargoId: cargoId as string | undefined,
        verificationStatus: verificationStatus as any,
        freshnessType: freshnessType as any,
      })

      res.json(
        successEnvelope(data, {
          domain: 'commodity-market-data',
          count,
          mvpBoundary:
            'Commodity Market Data ≠ Live Market Feed; stored observations only, data availability depends on verified sources; PAID/LICENSED sources excluded unless properly integrated; empty data is valid',
        })
      )
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const record = await commodityMarketDataService.getById(id)
      if (!record) return res.status(404).json(notFoundEnvelope('CommodityMarketData', id))
      res.json(
        successEnvelope(record, {
          domain: 'commodity-market-data',
          count: 1,
          mvpBoundary:
            'CommodityMarketData — per-element provenance; price/currency/priceUnit explicit; observedAt is market observation time',
        })
      )
    } catch (err) {
      next(err)
    }
  },
}
