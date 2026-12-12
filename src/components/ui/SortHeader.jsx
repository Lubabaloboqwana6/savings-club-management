import { ChevronUp, ChevronDown } from 'lucide-react'

/** Column header with sort indicator, used inside DataTable columns. */
export function SortHeader({ label, dir, onSort, active }) {
  return (
    <button
      type="button"
      onClick={onSort}
      className="inline-flex items-center gap-1 uppercase tracking-wide font-semibold text-xs"
    >
      {label}
      {active ? (
        dir === 'asc' ? (
          <ChevronUp className="w-3 h-3" />
        ) : (
          <ChevronDown className="w-3 h-3" />
        )
      ) : (
        <span className="w-3" />
      )}
    </button>
  )
}
