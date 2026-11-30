import { createContext, useCallback, useContext, useState } from 'react'
import { Toast, ToastContainer } from 'react-bootstrap'

const ToastContext = createContext(() => {})
const ICONS = { success: '✅', danger: '⚠️', info: 'ℹ️' }

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, variant = 'success') => {
    const v = variant === 'error' ? 'danger' : variant
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, variant: ICONS[v] ? v : 'success' }])
  }, [])

  const remove = (id) => setToasts((t) => t.filter((x) => x.id !== id))

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <ToastContainer position="bottom-center" className="p-3 position-fixed" style={{ zIndex: 2000 }}>
        {toasts.map((t) => (
          <Toast key={t.id} onClose={() => remove(t.id)} show delay={3500} autohide>
            <Toast.Body className="d-flex align-items-center gap-2">
              <span>{ICONS[t.variant]}</span>
              <span className="flex-grow-1">{t.message}</span>
            </Toast.Body>
          </Toast>
        ))}
      </ToastContainer>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
