// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Global mock registration — imported in vitest setup so EVERY test file
// runs against mocked prisma + mocked provider fetches.
// Import order matters: this must be imported before src/app in any test.
import '../helpers/prismaMock'
