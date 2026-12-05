// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Simple logger — development only, no secrets logged
export const logger = {
  info: (...args: unknown[]) => console.log('[INFO]', ...args),
  warn: (...args: unknown[]) => console.warn('[WARN]', ...args),
  error: (...args: unknown[]) => console.error('[ERROR]', ...args),
}
