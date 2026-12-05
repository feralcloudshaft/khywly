// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { vesselTypeController } from './vesselType.controller'

export const vesselTypeRouter = Router()

vesselTypeRouter.get('/', vesselTypeController.list)
vesselTypeRouter.get('/:id', vesselTypeController.getById)
