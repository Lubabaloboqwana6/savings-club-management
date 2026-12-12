export function StatCard({
  label,
  value,
  delta,
  deltaTone = 'neutral',
  icon: Icon,
  hint,
  className = '',
}) {
  const deltaClasses = {
    positive: 'text-green-700 bg-green-50 border-green-200',
    negative: 'text-red-700 bg-red-50 border-red-200',
    neutral: 'text-slate-600 bg-slate-100 border-slate-200',
  }[deltaTone]

  return (
    <Card className={`p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
        {Icon && (
          <div className="p-2 rounded-md bg-navy-50 text-navy-700">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
        )}
      </div>
      <p className="mt-2 text-2xl font-semibold text-slate-900 tracking-tight tabular-nums">
        {value}
      </p>
      <div className="mt-2 flex items-center gap-2 min-h-[22px]">
        {delta && (
          <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-xs font-medium ${deltaClasses}`}>
            {delta}
          </span>
        )}
        {hint && <span className="text-xs text-slate-500">{hint}</span>}
      </div>
    </Card>
  )
}
