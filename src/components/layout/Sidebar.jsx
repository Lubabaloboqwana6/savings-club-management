import { NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import {
  LayoutDashboard, Users, Wallet, Landmark, Receipt, Settings, ShieldCheck,
  PiggyBank, UserRound, Bell, FileText,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { ROLES } from '../../lib/constants'
import { NavSection } from '../ui/NavSection'

const ICONS = {
  LayoutDashboard, Users, Wallet, Landmark, Receipt, Settings, ShieldCheck,
  PiggyBank, UserRound, Bell, FileText,
}

const NAV_BY_ROLE = {
  [ROLES.SYSTEM_ADMIN]: [
    {
      label: 'Administration',
      items: [
        { label: 'Overview', to: '/system', icon: 'LayoutDashboard', end: true },
        { label: 'Users & Permissions', to: '/system/users', icon: 'ShieldCheck' },
        { label: 'System Configuration', to: '/system/config', icon: 'Settings' },
      ],
    },
  ],
  [ROLES.CLUB_ADMIN]: [
    {
      label: 'Club Management',
      items: [
        { label: 'Dashboard', to: '/admin', icon: 'LayoutDashboard', end: true },
        { label: 'Members', to: '/admin/members', icon: 'Users' },
        { label: 'Payroll', to: '/admin/payroll', icon: 'Receipt' },
        { label: 'Loan Applications', to: '/admin/loans/applications', icon: 'FileText', badgeFrom: 'pendingApplications' },
        { label: 'Active Loans', to: '/admin/loans', icon: 'Landmark' },
        { label: 'Transactions', to: '/admin/transactions', icon: 'Wallet' },
      ],
    },
  ],
  [ROLES.MEMBER]: [
    {
      label: 'My Club Account',
      items: [
        { label: 'Dashboard', to: '/member', icon: 'LayoutDashboard', end: true },
        { label: 'My Savings', to: '/member/savings', icon: 'PiggyBank' },
        { label: 'My Loans', to: '/member/loans', icon: 'Landmark' },
      ],
    },
    {
      label: 'Personal',
      items: [
        { label: 'Profile', to: '/member/profile', icon: 'UserRound' },
        { label: 'Notifications', to: '/member/notifications', icon: 'Bell' },
      ],
    },
  ],
}

export function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const { unreadCount, loanApplicationCount } = useData()
  const location = useLocation()

  useEffect(() => {
    onClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  if (!user) return null

  const sections = NAV_BY_ROLE[user.role] || []
  const decorate = (item) => {
    if (item.badgeFrom === 'pendingApplications') return { ...item, badge: loanApplicationCount }
    if (item.badgeFrom === 'unreadNotifications') return { ...item, badge: unreadCount }
    return item
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-navy-950/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy-900 transition-transform duration-200 ease-out
          lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-3 px-4 h-16 border-b border-navy-800 shrink-0">
          <div className="flex items-center justify-center w-9 h-9 rounded-md bg-green-500 text-navy-950 font-bold text-sm shrink-0">
            SC
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white leading-tight truncate">Savings Club</p>
            <p className="text-[10px] text-navy-300 leading-tight">Management System</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-5 px-2.5">
          {sections.map((section) => (
            <NavSection
              key={section.label}
              label={section.label}
              items={section.items.map(decorate)}
              onNavigate={onClose}
            />
          ))}
        </div>

        <div className="px-4 py-3.5 border-t border-navy-800 shrink-0">
          <p className="text-[10px] text-navy-300 leading-relaxed">
            Demonstration environment
          </p>
          <p className="text-[10px] text-navy-400 leading-relaxed">
            Fictional data — not live financial records
          </p>
        </div>
      </aside>
    </>
  )
}
