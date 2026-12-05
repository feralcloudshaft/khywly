// free signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { dataSourceController } from './dataSource.controller'

export const dataSourceRouter = Router()

// List — preserved from Batch 3B/4B
dataSourceRouter.get('/', dataSourceController.list)

// Create — Batch 7A
dataSourceRouter.post('/', dataSourceController.create)

// Usage — Batch 7B (static route before /:id)
dataSourceRouter.get('/:id/usage', dataSourceController.getUsage)

// Get by ID — preserved from earlier batches
dataSourceRouter.get('/:id', dataSourceController.getById)

// Update — Batch 7A
dataSourceRouter.patch('/:id', dataSourceController.update)

// Delete — Batch 7B with usage protection
dataSourceRouter.delete('/:id', dataSourceController.delete)