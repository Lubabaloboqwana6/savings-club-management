const toneClasses = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  navy: 'bg-navy-50 text-navy-700 border-navy-200',
  success: 'bg-green-50 text-green-700 border-green-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
  info: 'bg-sky-50 text-sky-700 border-sky-200',
}

const dotClasses = {
  neutral: 'bg-slate-400',
  navy: 'bg-navy-500',
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  info: 'bg-sky-500',
}

export function Badge({ tone = 'neutral', dot = false, className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-medium whitespace-nowrap ${toneClasses[tone]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotClasses[tone]}`} aria-hidden="true" />}
      {children}
    </span>
  )
}

/** Map domain statuses to badge tones in one place for consistency */
const STATUS_TONES = {
  // loan workflow
  draft: 'neutral',
  submitted: 'info',
  under_review: 'warning',
  approved: 'navy',
  disbursed: 'navy',
  active: 'success',
  settled: 'neutral',
  rejected: 'danger',
  // member status
  active_member: 'success',
  suspended: 'warning',
  closed: 'neutral',
  // transaction status
  posted: 'success',
  reversed: 'danger',
  pending: 'warning',
  // payroll
  processed: 'success',
  processing: 'warning',
  failed: 'danger',
}

export function StatusPill({ status, label, className = '' }) {
  return (
    <Badge tone={STATUS_TONES[status] || 'neutral'} dot className={className}>
      {label || status}
    </Badge>
  )
}
