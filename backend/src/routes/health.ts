// free signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { healthController } from '../controllers/healthController'

export const healthRouter = Router()

healthRouter.get('/health', healthController)
