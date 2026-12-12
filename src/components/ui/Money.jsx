import { formatCurrency, formatSignedCurrency } from '../../lib/format'

export function Money({ amount, signed = false, bold = false, className = '' }) {
  const text = signed ? formatSignedCurrency(amount) : formatCurrency(amount)
  const tone =
    signed && typeof amount === 'number' && amount < 0
      ? 'text-red-700'
      : signed && typeof amount === 'number' && amount > 0
        ? 'text-green-700'
        : 'text-slate-900'
  return (
    <span className={`tabular-nums ${tone} ${bold ? 'font-semibold' : ''} ${className}`}>
      {text}
    </span>
  )
}
