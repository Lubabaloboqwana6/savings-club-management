import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import { AppLayout, RoleGate } from './components/layout'
import { ToastProvider } from './components/ui/Toast'
import { SignIn } from './features/auth/SignIn'
import { DesignSystemPage, SystemAdminDashboard } from './features/systemAdmin/index'
import { ClubAdminDashboard, MembersPage, MemberProfilePage, PayrollPage } from './features/clubAdmin'
import { MemberDashboard } from './features/member'
import { PlaceholderPage } from './features/shared/PageHeader'
import { ROLES } from './lib/constants'

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/" element={<Navigate to="/sign-in" replace />} />

              <Route element={<AppLayout />}>
                {/* Design system reference (available to admins during the build) */}
                <Route
                  path="/design"
                  element={
                    <RoleGate roles={[ROLES.SYSTEM_ADMIN, ROLES.CLUB_ADMIN]}>
                      <DesignSystemPage />
                    </RoleGate>
                  }
                />

                {/* System administrator */}
                <Route
                  path="/system"
                  element={
                    <RoleGate roles={[ROLES.SYSTEM_ADMIN]}>
                      <SystemAdminDashboard />
                    </RoleGate>
                  }
                />
                <Route
                  path="/system/users"
                  element={
                    <RoleGate roles={[ROLES.SYSTEM_ADMIN]}>
                      <PlaceholderPage
                        title="Users & Permissions"
                        description="Manage administrator and member accounts, roles and access."
                      />
                    </RoleGate>
                  }
                />
                <Route
                  path="/system/config"
                  element={
                    <RoleGate roles={[ROLES.SYSTEM_ADMIN]}>
                      <PlaceholderPage
                        title="System Configuration"
                        description="Contribution amounts, loan interest methods and club settings."
                      />
                    </RoleGate>
                  }
                />

                {/* Club administrator */}
                <Route
                  path="/admin"
                  element={
                    <RoleGate roles={[ROLES.CLUB_ADMIN]}>
                      <ClubAdminDashboard />
                    </RoleGate>
                  }
                />
                <Route
                  path="/admin/members"
                  element={
                    <RoleGate roles={[ROLES.CLUB_ADMIN]}>
                      <MembersPage />
                    </RoleGate>
                  }
                />
                <Route
                  path="/admin/members/:memberId"
                  element={
                    <RoleGate roles={[ROLES.CLUB_ADMIN]}>
                      <MemberProfilePage />
                    </RoleGate>
                  }
                />
                <Route
                  path="/admin/payroll"
                  element={
                    <RoleGate roles={[ROLES.CLUB_ADMIN]}>
                      <PayrollPage />
                    </RoleGate>
                  }
                />
                <Route
                  path="/admin/loans"
                  element={
                    <RoleGate roles={[ROLES.CLUB_ADMIN]}>
                      <PlaceholderPage
                        title="Active Loans"
                        description="Loan book with balances, instalments and repayment tracking."
                      />
                    </RoleGate>
                  }
                />
                <Route
                  path="/admin/loans/applications"
                  element={
                    <RoleGate roles={[ROLES.CLUB_ADMIN]}>
                      <PlaceholderPage
                        title="Loan Applications"
                        description="Review submitted applications and approve or reject them."
                      />
                    </RoleGate>
                  }
                />
                <Route
                  path="/admin/transactions"
                  element={
                    <RoleGate roles={[ROLES.CLUB_ADMIN]}>
                      <PlaceholderPage
                        title="Transactions"
                        description="Full transaction ledger with reversals and adjustments — nothing is ever silently edited."
                      />
                    </RoleGate>
                  }
                />

                {/* Club member */}
                <Route
                  path="/member"
                  element={
                    <RoleGate roles={[ROLES.MEMBER]}>
                      <MemberDashboard />
                    </RoleGate>
                  }
                />
                <Route
                  path="/member/savings"
                  element={
                    <RoleGate roles={[ROLES.MEMBER]}>
                      <PlaceholderPage
                        title="My Savings"
                        description="Your contribution history and current savings balance."
                      />
                    </RoleGate>
                  }
                />
                <Route
                  path="/member/loans"
                  element={
                    <RoleGate roles={[ROLES.MEMBER]}>
                      <PlaceholderPage
                        title="My Loans"
                        description="Your loan balance, instalment schedule and repayment history."
                      />
                    </RoleGate>
                  }
                />
                <Route
                  path="/member/profile"
                  element={
                    <RoleGate roles={[ROLES.MEMBER]}>
                      <PlaceholderPage
                        title="My Profile"
                        description="Your personal and employment details on record with the club."
                      />
                    </RoleGate>
                  }
                />
                <Route
                  path="/member/notifications"
                  element={
                    <RoleGate roles={[ROLES.MEMBER]}>
                      <PlaceholderPage
                        title="Notifications"
                        description="Payments posted to your account and loan application outcomes."
                      />
                    </RoleGate>
                  }
                />
              </Route>

              <Route path="*" element={<Navigate to="/sign-in" replace />} />
            </Routes>
          </BrowserRouter>
        </DataProvider>
      </ToastProvider>
    </AuthProvider>
  )
}
