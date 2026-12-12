export function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-card shadow-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, action, className = '' }) {
  return (
    <div
      className={`flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-100 ${className}`}
    >
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        {subtitle && (
          <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export function CardBody({ className = '', children }) {
  return <div className={`px-5 py-4 ${className}`}>{children}</div>
}

export function CardFooter({ className = '', children }) {
  return (
    <div
      className={`px-5 py-3 border-t border-slate-100 bg-slate-50/60 rounded-b-card ${className}`}
    >
      {children}
    </div>
  )
}
