// free signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { commodityMarketDataController } from './commodityMarketData.controller'

export const commodityMarketDataRouter = Router()

commodityMarketDataRouter.get('/', commodityMarketDataController.list)
commodityMarketDataRouter.get('/:id', commodityMarketDataController.getById)
