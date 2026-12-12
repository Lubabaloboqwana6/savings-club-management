// Data access layer. Currently serves fictional demo data; each module here is
// the swap-in point for real Supabase queries later (same function signatures).
export * from './membersRepository'
export {
  clubConfig,
  members,
  currentMember,
  savingsTransactions,
  memberLoan,
  loanApplications,
  clubTransactions,
  payrollRuns,
  monthlyTotals,
  users,
  auditLog,
  notifications,
} from './demo/mockData'
