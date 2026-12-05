// free signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { portController } from './port.controller'

export const portRouter = Router()

portRouter.get('/', portController.list)
portRouter.get('/:id', portController.getById)
