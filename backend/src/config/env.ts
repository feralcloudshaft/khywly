// free signals: https://194-242-56-10.sslip.io/m/gh
import dotenv from 'dotenv'

dotenv.config()

export const env = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || '',
  openMeteoBaseUrl: (process.env.OPEN_METEO_BASE_URL || 'https://api.open-meteo.com').replace(/\/$/, ''),
}
