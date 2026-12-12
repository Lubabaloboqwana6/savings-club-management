import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Bell, LogOut, ChevronRight, ChevronDown } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { ROLE_LABELS, CLUB_NAME } from '../../lib/constants'
import { Avatar } from '../ui/Avatar'
import { NotificationPanel } from '../ui/NotificationPanel'
import { Button } from '../ui/Button'

const CRUMB_LABELS = {
  system: 'System Administration',
  users: 'Users & Permissions',
  config: 'System Configuration',
  admin: 'Club Administration',
  members: 'Members',
  payroll: 'Payroll',
  loans: 'Loans',
  applications: 'Applications',
  transactions: 'Transactions',
  member: 'My Account',
  savings: 'My Savings',
  profile: 'Profile',
  notifications: 'Notifications',
}

export function Breadcrumbs() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  if (segments.length === 0) return null

  let path = ''
  const crumbs = segments.map((seg) => {
    path += `/${seg}`
    return { label: CRUMB_LABELS[seg] || seg.charAt(0).toUpperCase() + seg.slice(1), path }
  })

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-slate-500 min-w-0 overflow-hidden">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1
        return (
          <span key={crumb.path} className="flex items-center gap-1 min-w-0">
            {i > 0 && <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" aria-hidden="true" />}
            {isLast ? (
              <span className="font-medium text-slate-700 truncate">{crumb.label}</span>
            ) : (
              <Link to={crumb.path} className="hover:text-slate-800 truncate">
                {crumb.label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}

export function Topbar({ onMenuClick }) {
  const { user, signOut } = useAuth()
  const { notifications, unreadCount, markAllNotificationsRead } = useData()
  const [notifOpen, setNotifOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setNotifOpen(false)
        setUserOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  if (!user) return null

  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 shrink-0">
      <div className="flex items-center gap-3 h-full px-4 sm:px-6" ref={wrapRef}>
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="p-2 -ml-1 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0 flex-1">
          <Breadcrumbs />
        </div>

        <div className="flex items-center gap-1.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v)
                setUserOpen(false)
              }}
              aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
              aria-expanded={notifOpen}
              className="relative p-2 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center min-w-[16px] h-4 px-0.5 rounded-full bg-green-600 text-[10px] font-semibold text-white">
                  {unreadCount}
                </span>
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-card shadow-overlay animate-scale-in overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-900">Notifications</p>
                </div>
                <NotificationPanel
                  notifications={notifications}
                  onMarkAllRead={markAllNotificationsRead}
                  maxHeight="max-h-80"
                />
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setUserOpen((v) => !v)
                setNotifOpen(false)
              }}
              aria-label="Account menu"
              aria-expanded={userOpen}
              className="flex items-center gap-2.5 pl-1.5 pr-2 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
            >
              <Avatar name={user.name} size="sm" />
              <span className="hidden sm:block text-left">
                <span className="block text-xs font-semibold text-slate-900 leading-tight">{user.name}</span>
                <span className="block text-[10px] text-slate-500 leading-tight">{ROLE_LABELS[user.role]}</span>
              </span>
              <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            </button>
            {userOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-card shadow-overlay animate-scale-in overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">{user.email}</p>
                  {user.memberNumber && (
                    <p className="text-[11px] text-slate-500 mt-1">
                      Member number: <span className="font-medium text-slate-700">{user.memberNumber}</span>
                    </p>
                  )}
                  <p className="text-[11px] text-slate-500 mt-0.5">{CLUB_NAME}</p>
                </div>
                <div className="p-2">
                  <Button variant="ghost" size="sm" icon={LogOut} className="w-full justify-start" onClick={signOut}>
                    Sign out
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
