// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { routeController } from './route.controller'

export const routeRouter = Router()

routeRouter.get('/', routeController.list)
routeRouter.get('/:id', routeController.getById)
