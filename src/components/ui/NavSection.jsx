import { NavLink } from 'react-router-dom'

/**
 * Renders a list of nav items as links, used inside the sidebar.
 * items: [{ label, to, icon, end?, badge? }]
 */
export function NavSection({ label, items, onNavigate }) {
  return (
    <div className="mb-6">
      {label && (
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-navy-300">
          {label}
        </p>
      )}
      <nav className="space-y-0.5" aria-label={label || 'Navigation'}>
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
              ${isActive
                ? 'bg-navy-800 text-white'
                : 'text-navy-200 hover:bg-navy-800/60 hover:text-white'}`
            }
          >
            {item.icon && <item.icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span className="truncate">{item.label}</span>
            {item.badge != null && item.badge > 0 && (
              <span className="ml-auto inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-green-500 text-[10px] font-semibold text-white">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
