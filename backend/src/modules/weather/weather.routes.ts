// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Router } from 'express'
import { weatherController } from './weather.controller'

export const weatherRouter = Router()

// Batch 4A provider endpoints — must be before /:id to avoid param capture
weatherRouter.get('/current', weatherController.getCurrentByCoordinates)
weatherRouter.get('/forecast', weatherController.getForecastByCoordinates)
weatherRouter.get('/current/port/:portId', weatherController.getCurrentByPort)

// Batch 4B — live provider-backed weather endpoint (no persistence)
// /live must be registered before /:id to prevent Express param capture
weatherRouter.get('/live', weatherController.getLive)

// Batch 5B — controlled forecast ingestion endpoint
// /ingest-forecast must be registered before /:id to prevent Express param capture
weatherRouter.post('/ingest-forecast', weatherController.ingestForecast)

// Batch 5C — forecast snapshot retrieval endpoints
// Static routes must come before /:id
weatherRouter.get('/forecast-snapshots', weatherController.listForecastSnapshots)
weatherRouter.get('/forecast-snapshots/:id', weatherController.getForecastSnapshotById)
weatherRouter.get('/forecast/latest', weatherController.getLatestForecast)

// Existing stored observation endpoints
weatherRouter.get('/', weatherController.list)
weatherRouter.get('/:id', weatherController.getById)
