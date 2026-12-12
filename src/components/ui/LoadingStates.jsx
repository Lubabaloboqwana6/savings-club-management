export function Skeleton({ className = '' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-slate-100 ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
    </div>
  )
}

export function StatCardSkeleton() {
  return (
    <div className="bg-white border border-slate-200 rounded-card shadow-card p-5">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-7 w-32" />
      <Skeleton className="mt-3 h-3.5 w-20" />
    </div>
  )
}

export function TableSkeleton({ rows = 5, cols = 5 }) {
  return (
    <div className="px-5 py-4 space-y-3" role="status" aria-label="Loading data">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4">
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton
              key={c}
              className={`h-4 ${c === 0 ? 'w-40' : c === cols - 1 ? 'w-16 ml-auto' : 'w-24'}`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export function PageLoading({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20" role="status" aria-label={label}>
      <svg className="w-8 h-8 text-navy-600 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <p className="mt-3 text-xs text-slate-500">{label}</p>
    </div>
  )
}
