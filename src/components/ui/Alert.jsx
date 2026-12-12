import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react'

const tones = {
  info: {
    icon: Info,
    classes: 'bg-sky-50 border-sky-200 text-sky-900',
    iconClasses: 'text-sky-500',
  },
  success: {
    icon: CheckCircle2,
    classes: 'bg-green-50 border-green-200 text-green-900',
    iconClasses: 'text-green-600',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'bg-amber-50 border-amber-200 text-amber-900',
    iconClasses: 'text-amber-500',
  },
  danger: {
    icon: XCircle,
    classes: 'bg-red-50 border-red-200 text-red-900',
    iconClasses: 'text-red-600',
  },
}

export function Alert({ tone = 'info', title, children, className = '' }) {
  const { icon: Icon, classes, iconClasses } = tones[tone]
  return (
    <div className={`flex gap-3 p-3.5 rounded-md border ${classes} ${className}`} role="alert">
      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconClasses}`} aria-hidden="true" />
      <div className="min-w-0">
        {title && <p className="text-sm font-semibold">{title}</p>}
        {children && <div className="text-xs leading-relaxed mt-0.5 opacity-90">{children}</div>}
      </div>
    </div>
  )
}
