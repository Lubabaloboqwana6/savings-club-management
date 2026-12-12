export const ROLES = {
  SYSTEM_ADMIN: 'system_admin',
  CLUB_ADMIN: 'club_admin',
  MEMBER: 'member',
}

export const ROLE_LABELS = {
  [ROLES.SYSTEM_ADMIN]: 'System Administrator',
  [ROLES.CLUB_ADMIN]: 'Club Administrator',
  [ROLES.MEMBER]: 'Club Member',
}

export const CLUB_NAME = 'Mamelodi Savings Club'

export const LOAN_STATUS_LABELS = {
  draft: 'Draft',
  submitted: 'Submitted',
  under_review: 'Under Review',
  approved: 'Approved',
  disbursed: 'Disbursed',
  active: 'Active',
  settled: 'Settled',
  rejected: 'Rejected',
}

export const TRANSACTION_TYPE_LABELS = {
  contribution: 'Monthly Contribution',
  payroll_deduction: 'Payroll Deduction',
  loan_disbursement: 'Loan Disbursement',
  loan_repayment: 'Loan Repayment',
  interest_charge: 'Interest Charge',
  interest_credit: 'Interest Credit',
  reversal: 'Reversal',
  adjustment: 'Adjustment',
  withdrawal: 'Withdrawal',
}
