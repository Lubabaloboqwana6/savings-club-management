const zarFormatter = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const zarWholeFormatter = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** "R 12 345,67" style ZAR amount (en-ZA locale uses space group + comma decimals) */
export function formatCurrency(amount, { whole = false } = {}) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return '—'
  }
  return (whole ? zarWholeFormatter : zarFormatter).format(Number(amount))
}

/** Signed variant, e.g. "+R 500,00" / "-R 1 200,00" */
export function formatSignedCurrency(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return '—'
  }
  const value = Number(amount)
  const prefix = value > 0 ? '+' : ''
  return prefix + formatCurrency(value)
}

/** DD/MM/YYYY, the standard South African date format */
export function formatDate(dateInput) {
  if (!dateInput) return '—'
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return '—'
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

/** Long form for headers: "12 December 2026" */
export function formatDateLong(dateInput) {
  if (!dateInput) return '—'
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-ZA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** "12 Dec 2026, 14:35" */
export function formatDateTime(dateInput) {
  if (!dateInput) return '—'
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return '—'
  const datePart = formatDate(date)
  const time = date.toLocaleTimeString('en-ZA', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  return `${datePart}, ${time}`
}

/** "Month YYYY", e.g. "December 2026" — used for payroll cycles */
export function formatMonthYear(dateInput) {
  if (!dateInput) return '—'
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' })
}

/** Compact month label for charts, e.g. "Jan", "Feb" */
export function formatMonthShort(dateInput) {
  if (!dateInput) return ''
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-ZA', { month: 'short' })
}

/** Percentages, e.g. "7,5%" */
export function formatPercent(value, fractionDigits = 1) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—'
  }
  return `${Number(value).toFixed(fractionDigits).replace('.', ',')}%`
}

/** Member number like "SC-00042" */
export function formatMemberNumber(number) {
  if (number === null || number === undefined) return '—'
  return `SC-${String(number).padStart(5, '0')}`
}

/** Human friendly relative time for notifications, e.g. "3 days ago" */
export function formatRelativeTime(dateInput, now = new Date()) {
  if (!dateInput) return '—'
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return '—'
  const seconds = Math.round((now.getTime() - date.getTime()) / 1000)
  if (seconds < 60) return 'Just now'
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`
  const days = Math.round(hours / 24)
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`
  return formatDate(date)
}

/** "Thandi M." style initials for avatars */
export function getInitials(name) {
  if (!name) return '?'
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}
