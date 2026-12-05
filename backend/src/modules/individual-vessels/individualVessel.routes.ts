// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { individualVesselController } from './individualVessel.controller'

export const individualVesselRouter = Router()

individualVesselRouter.get('/', individualVesselController.list)
individualVesselRouter.get('/:id', individualVesselController.getById)
