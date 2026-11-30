import { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'

/**
 * Shown while the signed-in session loads.
 * - spinner while loading (with a "slow connection" hint after 20s)
 * - after 5 minutes of trying (handled in lib/auth.jsx) shows the offline message with a Retry button
 */
export default function AuthLoading({ offline, onRetry }) {
  const [slow, setSlow] = useState(false)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 20000)
    return () => clearTimeout(t)
  }, [])

  if (offline) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-3">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="1" y1="1" x2="23" y2="23" />
          <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
          <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
          <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
          <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
        <h2 className="h4 mt-3">You're offline</h2>
        <p className="text-muted mb-4">We couldn't reach FarmLink. Please check your internet connection.</p>
        <Button className="btn-fl" disabled={busy} onClick={() => { setBusy(true); onRetry(); setTimeout(() => setBusy(false), 4000) }}>{busy ? 'Trying…' : 'Try again'}</Button>
      </div>
    )
  }

  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-3">
      <div className="spinner-border text-success" role="status" />
      {slow && <p className="text-muted mt-3 mb-0">Still loading — your connection seems slow. We'll keep trying…</p>}
    </div>
  )
}
