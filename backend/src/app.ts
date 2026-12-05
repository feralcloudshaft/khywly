// free signals: https://194-242-56-10.sslip.io/m/gh
import express from 'express'
import cors from 'cors'
import { healthRouter } from './routes/health'
import { dataSourceRouter } from './modules/data-sources/dataSource.routes'
import { portRouter } from './modules/ports/port.routes'
import { cargoRouter } from './modules/cargo/cargo.routes'
import { vesselTypeRouter } from './modules/vessel-types/vesselType.routes'
import { routeRouter } from './modules/routes/route.routes'
import { individualVesselRouter } from './modules/individual-vessels/individualVessel.routes'
import { commodityMarketDataRouter } from './modules/commodity-market-data/commodityMarketData.routes'
import { freightDataRouter } from './modules/freight-data/freightData.routes'
import { weatherRouter } from './modules/weather/weather.routes'
import { portCongestionRouter } from './modules/port-congestion/portCongestion.routes'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'

const app = express()

// CORS — allow frontend dev origin; no wildcard
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
)

app.use(express.json())

// API routes — preserve /api/v1/health, add core domain READ APIs
app.use('/api/v1', healthRouter)
app.use('/api/v1/data-sources', dataSourceRouter)
app.use('/api/v1/ports', portRouter)
app.use('/api/v1/cargo', cargoRouter)
app.use('/api/v1/vessel-types', vesselTypeRouter)
app.use('/api/v1/routes', routeRouter)
// Batch 3B — time-based domain READ APIs
app.use('/api/v1/individual-vessels', individualVesselRouter)
app.use('/api/v1/commodity-market-data', commodityMarketDataRouter)
app.use('/api/v1/freight-data', freightDataRouter)
app.use('/api/v1/weather', weatherRouter)
app.use('/api/v1/port-congestion', portCongestionRouter)

// 404 for unknown routes — controlled JSON response
app.use(notFoundHandler)

// Centralized error handler — no stack traces to clients
app.use(errorHandler)

export default app
