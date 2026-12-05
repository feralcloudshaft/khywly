// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { portCongestionController } from './portCongestion.controller'

export const portCongestionRouter = Router()

portCongestionRouter.get('/', portCongestionController.list)
portCongestionRouter.get('/:id', portCongestionController.getById)
