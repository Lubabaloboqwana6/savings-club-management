import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { clubConfig, notifications as demoNotifications } from '../data/demo/mockData'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [config, setConfig] = useState(clubConfig)
  const [notifications, setNotifications] = useState(demoNotifications)

  const updateConfig = useCallback((patch) => {
    setConfig((prev) => ({ ...prev, ...patch }))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const value = useMemo(
    () => ({
      config,
      updateConfig,
      notifications,
      markAllNotificationsRead,
      unreadCount: notifications.filter((n) => !n.read).length,
    }),
    [config, updateConfig, notifications, markAllNotificationsRead],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
