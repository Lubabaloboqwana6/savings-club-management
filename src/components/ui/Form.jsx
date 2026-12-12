import { Check } from 'lucide-react'

export function FormField({ label, htmlFor, required, hint, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block text-xs font-medium text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-[11px] text-slate-500">{hint}</p>}
      {error && (
        <p className="mt-1 text-[11px] text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

const controlClasses =
  'w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-md placeholder:text-slate-400 hover:border-slate-400 focus:border-navy-500 focus:shadow-focus transition-colors outline-none disabled:bg-slate-50 disabled:text-slate-400'

export function TextInput(props) {
  return <input type="text" className={controlClasses} {...props} />
}

export function NumberInput(props) {
  return <input type="number" className={`${controlClasses} tabular-nums`} {...props} />
}

export function SelectInput({ options = [], placeholder, ...props }) {
  return (
    <select className={controlClasses} {...props}>
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

export function TextArea({ rows = 3, ...props }) {
  return <textarea rows={rows} className={`${controlClasses} h-auto py-2 leading-relaxed`} {...props} />
}

export function Toggle({ checked, onChange, label, disabled }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2.5 group"
    >
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors
          ${checked ? 'bg-navy-600' : 'bg-slate-300'} ${disabled ? 'opacity-50' : ''}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform
            ${checked ? 'translate-x-4' : ''}`}
        />
      </span>
      {label && <span className="text-sm text-slate-700">{label}</span>}
    </button>
  )
}

export function Checkbox({ checked, onChange, label }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <span
        className="w-4 h-4 rounded border border-slate-300 bg-white flex items-center justify-center
          peer-checked:bg-navy-600 peer-checked:border-navy-600 transition-colors"
        aria-hidden="true"
      >
        {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </span>
      {label}
    </label>
  )
}
