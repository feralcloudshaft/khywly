// free signals: https://194-242-56-10.sslip.io/m/gh
import { Request, Response } from 'express'

export const healthController = (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'navigate-ai-backend',
    timestamp: new Date().toISOString(),
  })
}
