import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Info, XCircle } from 'lucide-react'

const ToastContext = createContext(null)

const TONES = {
  success: { icon: CheckCircle2, classes: 'border-green-200 text-green-900', iconClasses: 'text-green-600' },
  info: { icon: Info, classes: 'border-sky-200 text-sky-900', iconClasses: 'text-sky-600' },
  danger: { icon: XCircle, classes: 'border-red-200 text-red-900', iconClasses: 'text-red-600' },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const push = useCallback((message, tone = 'success') => {
    const id = ++idRef.current
    setToasts((prev) => [...prev, { id, message, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 5000)
  }, [])

  const value = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] space-y-2 w-80 max-w-[calc(100vw-2rem)]" aria-live="polite">
        {toasts.map((t) => {
          const { icon: Icon, classes, iconClasses } = TONES[t.tone] || TONES.info
          return (
            <div
              key={t.id}
              role="status"
              className={`flex items-start gap-2.5 bg-white border rounded-card shadow-overlay px-4 py-3 animate-slide-in ${classes}`}
            >
              <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconClasses}`} aria-hidden="true" />
              <p className="text-xs leading-relaxed">{t.message}</p>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
