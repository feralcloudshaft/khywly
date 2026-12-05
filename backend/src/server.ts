// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import app from './app'
import { env } from './config/env'
import { logger } from './utils/logger'

const port = env.port

app.listen(port, '0.0.0.0', () => {
  logger.info(`navigate-ai-backend listening on port ${port} [${env.nodeEnv}]`)
})
