const variants = {
  primary:
    'bg-navy-700 text-white hover:bg-navy-800 active:bg-navy-900 shadow-sm border border-transparent',
  secondary:
    'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400 active:bg-slate-100',
  success:
    'bg-green-600 text-white hover:bg-green-700 active:bg-green-800 shadow-sm border border-transparent',
  danger:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm border border-transparent',
  dangerOutline:
    'bg-white text-red-700 border border-red-300 hover:bg-red-50 active:bg-red-100',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent',
}

const sizes = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-md',
  md: 'h-10 px-4 text-sm gap-2 rounded-md',
  lg: 'h-11 px-5 text-sm gap-2 rounded-md',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  disabled,
  children,
  ...rest
}) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-colors duration-150 select-none
        focus-visible:shadow-focus disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...rest}
    >
      {Icon && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} aria-hidden="true" />}
      {children}
    </button>
  )
}

export function IconButton({ icon: Icon, label, className = '', ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-500
        hover:bg-slate-100 hover:text-slate-800 transition-colors focus-visible:shadow-focus ${className}`}
      {...rest}
    >
      <Icon className="w-4.5 h-4.5 w-[18px] h-[18px]" aria-hidden="true" />
    </button>
  )
}
