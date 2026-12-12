import { getInitials } from '../../lib/format'

const sizes = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-9 h-9 text-xs',
  lg: 'w-12 h-12 text-sm',
}

const toneClasses = [
  'bg-navy-100 text-navy-700',
  'bg-green-100 text-green-700',
  'bg-amber-100 text-amber-800',
  'bg-sky-100 text-sky-700',
]

export function Avatar({ name, size = 'md', className = '' }) {
  const tone = toneClasses[(name || '?').length % toneClasses.length]
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-semibold shrink-0 ${sizes[size]} ${tone} ${className}`}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  )
}
