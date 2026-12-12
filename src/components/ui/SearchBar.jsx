import { Search, X } from 'lucide-react'

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search…',
  className = '',
  onClear,
}) {
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full h-10 pl-9 pr-9 text-sm bg-white border border-slate-300 rounded-md
          placeholder:text-slate-400 hover:border-slate-400 focus:border-navy-500 focus:shadow-focus
          transition-colors outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && onClear && (
        <button
          type="button"
          onClick={() => onClear()}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  )
}

/** Dropdown filter chip, e.g. status or period filters */
export function FilterSelect({ label, value, onChange, options, className = '' }) {
  return (
    <label className={`inline-flex items-center gap-2 text-xs text-slate-500 ${className}`}>
      {label && <span className="whitespace-nowrap">{label}</span>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 pl-3 pr-8 text-sm bg-white border border-slate-300 rounded-md
          hover:border-slate-400 focus:border-navy-500 focus:shadow-focus transition-colors
          outline-none appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.6rem_center]"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  )
}
