import { formatRelativeTime } from '../../lib/format'
import { Bell, CheckCheck } from 'lucide-react'

/**
 * Notification panel used in the top bar dropdown and on the member
 * notifications page.
 */
export function NotificationPanel({ notifications, onMarkAllRead, maxHeight = 'max-h-96' }) {
  const unread = notifications.filter((n) => !n.read).length

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <Bell className="w-5 h-5 text-slate-300" aria-hidden="true" />
        <p className="mt-2 text-xs text-slate-500">No notifications</p>
      </div>
    )
  }

  return (
    <div>
      {unread > 0 && onMarkAllRead && (
        <div className="flex justify-end px-4 pt-2">
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1 text-xs font-medium text-navy-600 hover:text-navy-800"
          >
            <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Mark all as read
          </button>
        </div>
      )}
      <ul className={`overflow-y-auto ${maxHeight} divide-y divide-slate-100`}>
        {notifications.map((n) => (
          <li
            key={n.id}
            className={`flex gap-3 px-4 py-3 transition-colors hover:bg-slate-50 ${n.read ? '' : 'bg-navy-50/40'}`}
          >
            <span
              className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${n.read ? 'bg-slate-200' : 'bg-navy-500'}`}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className={`text-xs leading-relaxed ${n.read ? 'text-slate-600' : 'text-slate-900 font-medium'}`}>
                {n.message}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">{formatRelativeTime(n.date)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
