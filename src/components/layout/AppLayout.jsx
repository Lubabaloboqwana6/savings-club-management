import { useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { ROLES } from '../../lib/constants'

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) return <Navigate to="/sign-in" replace />

  return (
    <div className="min-h-screen">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
        <footer className="px-6 py-4 border-t border-slate-200 text-[11px] text-slate-400">
          Savings Club Management System — demonstration environment with fictional data. All
          figures in South African Rand (ZAR).
        </footer>
      </div>
    </div>
  )
}

/** Restricts a route branch to specific roles. */
export function RoleGate({ roles, children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/sign-in" replace />
  if (!roles.includes(user.role)) {
    const home = {
      [ROLES.SYSTEM_ADMIN]: '/system',
      [ROLES.CLUB_ADMIN]: '/admin',
      [ROLES.MEMBER]: '/member',
    }[user.role]
    return <Navigate to={home} replace />
  }
  return children
}
