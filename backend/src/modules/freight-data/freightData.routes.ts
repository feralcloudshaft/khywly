import { Router } from 'express'
import { freightDataController } from './freightData.controller'

export const freightDataRouter = Router()

freightDataRouter.get('/', freightDataController.list)
freightDataRouter.get('/:id', freightDataController.getById)
