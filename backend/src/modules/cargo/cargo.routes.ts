// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { cargoController } from './cargo.controller'

export const cargoRouter = Router()

cargoRouter.get('/', cargoController.list)
cargoRouter.get('/:id', cargoController.getById)
