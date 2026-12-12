// Pure loan domain helpers. No React, no data access — safe to unit test and
// reusable once real data arrives. These do not define financial policy; they
// only compute from values supplied by configuration and data.

/** Next instalment due date: same day-of-month as loan start, following month. */
export function nextRepaymentDate(loan, today = new Date()) {
  if (!loan?.startDate) return null
  const start = new Date(loan.startDate)
  if (Number.isNaN(start.getTime())) return null
  const due = new Date(today.getFullYear(), today.getMonth(), start.getDate())
  if (due <= today) {
    due.setMonth(due.getMonth() + 1)
  }
  return due
}

/** True when the loan still has an outstanding balance and is active. */
export function hasOutstandingBalance(loan) {
  return Boolean(loan) && loan.status === 'active' && Number(loan.balance) > 0
}
