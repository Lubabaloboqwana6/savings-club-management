import { SearchX } from 'lucide-react'

export function EmptyState({
  icon: Icon = SearchX,
  title,
  message,
  action,
  className = '',
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center px-6 py-10 ${className}`}>
      <div className="p-3 rounded-full bg-slate-100 text-slate-400">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-slate-900">{title}</h3>
      {message && <p className="mt-1 text-xs text-slate-500 max-w-sm leading-relaxed">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
