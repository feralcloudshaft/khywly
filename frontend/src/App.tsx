// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useEffect, useState } from 'react'
import './App.css'

type HealthState = 'checking' | 'connected' | 'not-connected'

function App() {
  const [health, setHealth] = useState<HealthState>('checking')

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_BASE_URL || ''
    const url = apiBase ? `${apiBase}/api/v1/health` : '/api/v1/health'

    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data?.status === 'ok') setHealth('connected')
        else setHealth('not-connected')
      })
      .catch(() => setHealth('not-connected'))
  }, [])

  return (
    <div className="app">
      <h1>NAVIGATE AI</h1>
      <p className="subtitle">NAVIGATE AI MVP Foundation</p>
      <p className="phase">PHASE 2B — BATCH 1: Project Foundation</p>

      <div className="health">
        <span className="health-label">Backend:</span>{' '}
        {health === 'checking' && <span className="health-checking">Checking...</span>}
        {health === 'connected' && <span className="health-connected">Connected</span>}
        {health === 'not-connected' && <span className="health-not-connected">Not Connected</span>}
      </div>

      <div className="info">
        <p>Frontend: React + Vite + TypeScript</p>
        <p>Backend: Node.js + Express + TypeScript — GET /api/v1/health</p>
        <p>Database: PostgreSQL + Prisma — infrastructure only</p>
      </div>
    </div>
  )
}

export default App
