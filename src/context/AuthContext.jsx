import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

// Prototype demo accounts. These are clearly labelled fictional users for the
// demonstration phase only; real authentication replaces this in the Supabase phase.
const DEMO_USERS = {
  'systemadmin@example.com': {
    id: 'u-sys',
    name: 'Nomsa Dlamini',
    email: 'systemadmin@example.com',
    role: 'system_admin',
    memberNumber: null,
  },
  'clubadmin@example.com': {
    id: 'u-admin',
    name: 'Sipho Ndlovu',
    email: 'clubadmin@example.com',
    role: 'club_admin',
    memberNumber: 'SC-00007',
  },
  'member@example.com': {
    id: 'u-member',
    name: 'Thandi Mokoena',
    email: 'member@example.com',
    role: 'member',
    memberNumber: 'SC-00042',
    memberId: 'm-0042',
  },
}

const ROLE_HOME = {
  system_admin: '/system',
  club_admin: '/admin',
  member: '/member',
}

/** Resolves a demo email to its role, or null when unknown. */
export function resolveDemoRole(email) {
  const account = DEMO_USERS[String(email).trim().toLowerCase()]
  return account ? account.role : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const signIn = useCallback((email) => {
    setUser(DEMO_USERS[String(email).trim().toLowerCase()] || null)
  }, [])

  const signOut = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      signIn,
      signOut,
      roleHome: user ? ROLE_HOME[user.role] : '/sign-in',
    }),
    [user, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
