// free signals: https://194-242-56-10.sslip.io/m/gh
import { Request, Response, NextFunction } from 'express'
import { logger } from '../utils/logger'

// Centralized error handler — never expose stack or secrets to clients
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const message = err instanceof Error ? err.message : 'Internal server error'
  logger.error('Unhandled error:', message)
  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
    },
  })
}

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found',
    },
  })
}
