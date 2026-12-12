// Fictional demonstration data only. No real financial policies are implied.
// All amounts are in ZAR and formatted via lib/format.js (en-ZA locale).

export const clubConfig = {
  clubName: 'Mamelodi Workers Savings Club',
  employerName: 'Bakwena Logistics (Pty) Ltd',
  monthlyContribution: 350,
  payrollCycle: 'monthly',
  payrollDay: 25,
  loanInterestMethod: 'reducing_balance',
  loanInterestRate: 7.5,
  maxLoanTermMonths: 24,
  financialYearEnd: '12/31',
}

const firstNames = [
  'Thandi', 'Sipho', 'Nomsa', 'Jabulani', 'Lerato', 'Bongani', 'Ayanda', 'Sibusiso',
  'Nomvula', 'Karabo', 'Tshepo', 'Puleng', 'Mandla', 'Zanele', 'Kagiso', 'Refilwe',
  'Themba', 'Naledi', 'Bongiwe', 'Sello', 'Mpho', 'Dineo', 'Andile', 'Sithembile',
  'Tebogo', 'Nomathemba', 'Vusi', 'Palesa', 'Lindiwe', 'Sizwe',
]

const lastNames = [
  'Mokoena', 'Ndlovu', 'Dlamini', 'Khumalo', 'Nkosi', 'Mahangu', 'Sithole', 'Mahlangu',
  'Maseko', 'Zwane', 'Mabaso', 'Ngcobo', 'Mthembu', 'Molefe', 'Tau', 'Molapo',
  'Radebe', 'Motaung', 'Mabuza', 'Nyembe',
]

const departments = ['Warehouse Operations', 'Drivers & Fleet', 'Administration', 'Maintenance', 'Dispatch']

// Deterministic pseudo-random so the demo data is stable between reloads
function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const rand = seededRandom(20261212)

function pick(arr) {
  return arr[Math.floor(rand() * arr.length)]
}

function intBetween(min, max) {
  return Math.floor(rand() * (max - min + 1)) + min
}

function roundedAmount(min, max) {
  return Math.round((min + rand() * (max - min)) / 50) * 50
}

function uniqueEmployeeId(used) {
  let candidate
  do {
    candidate = `BL-${intBetween(10000, 99999)}`
  } while (used.has(candidate))
  used.add(candidate)
  return candidate
}

const usedEmployeeIds = new Set()

export const members = Array.from({ length: 112 }, (_, i) => {
  const number = i + 1
  const name = `${pick(firstNames)} ${pick(lastNames)}`
  const joinYear = pick([2021, 2022, 2023, 2024, 2025])
  const joinMonth = intBetween(0, 11)
  const statusRoll = rand()
  const status = statusRoll > 0.94 ? 'suspended' : statusRoll > 0.9 ? 'inactive' : 'active_member'
  const contributions = roundedAmount(350, 1200)
  const savingsBalance = contributions * intBetween(4, 30) + roundedAmount(0, 900)
  const hasLoan = status === 'active_member' && rand() > 0.6
  return {
    id: `m-${String(number).padStart(4, '0')}`,
    memberNumber: `SC-${String(number).padStart(5, '0')}`,
    name,
    email: `${name.toLowerCase().replace(/[^a-z ]/g, '').replace(/ /g, '.')}@bakwena.co.za`,
    department: pick(departments),
    employmentStatus: status === 'inactive' ? 'left_employer' : 'employed',
    employeeId: uniqueEmployeeId(usedEmployeeIds),
    status,
    joinedAt: `${joinYear}-${String(joinMonth + 1).padStart(2, '0')}-01`,
    monthlyContribution: contributions,
    savingsBalance,
    activeLoanBalance: hasLoan ? roundedAmount(1500, 32000) : 0,
    phone: `0${intBetween(6, 8)}${intBetween(10000000, 99999999)}`,
  }
})

// Ensure the signed-in demo member exists with known details
if (!members.find((m) => m.memberNumber === 'SC-00042')) {
  members[41] = {
    ...members[41],
    id: 'm-0042',
    memberNumber: 'SC-00042',
    name: 'Thandi Mokoena',
    email: 'thandi.mokoena@bakwena.co.za',
    department: 'Administration',
    employmentStatus: 'employed',
    status: 'active_member',
    joinedAt: '2022-03-01',
    monthlyContribution: 500,
    savingsBalance: 28450,
    activeLoanBalance: 6800,
    phone: '0823456789',
  }
}

export const currentMember = members.find((m) => m.memberNumber === 'SC-00042')

export const savingsTransactions = [
  { id: 't-001', memberId: 'm-0042', date: '2026-11-25', type: 'payroll_deduction', description: 'Payroll deduction — November 2026', amount: 500, status: 'posted', reference: 'PR-2026-11' },
  { id: 't-002', memberId: 'm-0042', date: '2026-11-02', type: 'loan_repayment', description: 'Loan repayment — Loan L-0042-01', amount: -850, status: 'posted', reference: 'LR-1187' },
  { id: 't-003', memberId: 'm-0042', date: '2026-10-25', type: 'payroll_deduction', description: 'Payroll deduction — October 2026', amount: 500, status: 'posted', reference: 'PR-2026-10' },
  { id: 't-004', memberId: 'm-0042', date: '2026-09-25', type: 'payroll_deduction', description: 'Payroll deduction — September 2026', amount: 500, status: 'posted', reference: 'PR-2026-09' },
  { id: 't-005', memberId: 'm-0042', date: '2026-09-15', type: 'loan_disbursement', description: 'Loan disbursement — Loan L-0042-01', amount: 12000, status: 'posted', reference: 'L-0042-01' },
  { id: 't-006', memberId: 'm-0042', date: '2026-08-25', type: 'payroll_deduction', description: 'Payroll deduction — August 2026', amount: 500, status: 'posted', reference: 'PR-2026-08' },
  { id: 't-007', memberId: 'm-0042', date: '2026-07-25', type: 'payroll_deduction', description: 'Payroll deduction — July 2026', amount: 500, status: 'reversed', reference: 'PR-2026-07' },
  { id: 't-008', memberId: 'm-0042', date: '2026-07-28', type: 'reversal', description: 'Reversal of duplicate July deduction (PR-2026-07)', amount: -500, status: 'posted', reference: 'RV-0092' },
  { id: 't-009', memberId: 'm-0042', date: '2026-07-25', type: 'payroll_deduction', description: 'Payroll deduction — July 2026 (corrected posting)', amount: 500, status: 'posted', reference: 'PR-2026-07R' },
]

export const memberLoan = {
  id: 'L-0042-01',
  memberId: 'm-0042',
  principal: 12000,
  rate: 7.5,
  interestMethod: 'reducing_balance',
  termMonths: 18,
  startDate: '2026-09-15',
  status: 'active',
  instalment: 850,
  balance: 6800,
  totalRepaid: 5200,
}

export const loanApplications = [
  {
    id: 'LA-0105',
    memberId: 'm-0004',
    memberName: members[3]?.name || 'Karabo Sithole',
    memberNumber: members[3]?.memberNumber || 'SC-00004',
    amount: 15000,
    termMonths: 12,
    purpose: 'Home improvements',
    submittedAt: '2026-12-08',
    status: 'submitted',
    interestMethod: 'reducing_balance',
  },
  {
    id: 'LA-0104',
    memberId: 'm-0011',
    memberName: members[10]?.name || 'Tshepo Zwane',
    memberNumber: members[10]?.memberNumber || 'SC-00011',
    amount: 8000,
    termMonths: 10,
    purpose: 'Family emergency',
    submittedAt: '2026-12-05',
    status: 'under_review',
    interestMethod: 'reducing_balance',
  },
  {
    id: 'LA-0103',
    memberId: 'm-0017',
    memberName: members[16]?.name || 'Bongiwe Tau',
    memberNumber: members[16]?.memberNumber || 'SC-00017',
    amount: 25000,
    termMonths: 24,
    purpose: 'Vehicle purchase',
    submittedAt: '2026-12-01',
    status: 'under_review',
    interestMethod: 'reducing_balance',
  },
  {
    id: 'LA-0102',
    memberId: 'm-0021',
    memberName: members[20]?.name || 'Sizwe Motaung',
    memberNumber: members[20]?.memberNumber || 'SC-00021',
    amount: 5000,
    termMonths: 6,
    purpose: 'School fees',
    submittedAt: '2026-11-20',
    status: 'approved',
    interestMethod: 'reducing_balance',
    reviewedBy: 'Sipho Ndlovu',
    reviewedAt: '2026-11-24',
  },
  {
    id: 'LA-0101',
    memberId: 'm-0009',
    memberName: members[8]?.name || 'Nomvula Ngcobo',
    memberNumber: members[8]?.memberNumber || 'SC-00009',
    amount: 40000,
    termMonths: 36,
    purpose: 'Bond deposit',
    submittedAt: '2026-11-14',
    status: 'rejected',
    interestMethod: 'reducing_balance',
    reviewedBy: 'Sipho Ndlovu',
    reviewedAt: '2026-11-18',
    rejectionReason: 'Term exceeds the configured maximum loan term.',
  },
]

export const clubTransactions = [
  { id: 'tx-2201', date: '2026-11-25', memberId: 'm-0042', memberName: 'Thandi Mokoena', type: 'payroll_deduction', amount: 500, status: 'posted', reference: 'PR-2026-11', postedBy: 'System — Payroll Import' },
  { id: 'tx-2202', date: '2026-11-25', memberId: 'm-0001', memberName: members[0]?.name || 'Ayanda Khumalo', type: 'payroll_deduction', amount: 350, status: 'posted', reference: 'PR-2026-11', postedBy: 'System — Payroll Import' },
  { id: 'tx-2203', date: '2026-11-22', memberId: 'm-0007', memberName: members[6]?.name || 'Kagiso Molefe', type: 'loan_repayment', amount: 1200, status: 'posted', reference: 'LR-1193', postedBy: 'Sipho Ndlovu' },
  { id: 'tx-2204', date: '2026-11-20', memberId: 'm-0014', memberName: members[13]?.name || 'Zanele Mabaso', type: 'loan_disbursement', amount: 18500, status: 'posted', reference: 'L-0014-02', postedBy: 'Sipho Ndlovu' },
  { id: 'tx-2205', date: '2026-11-18', memberId: 'm-0009', memberName: members[8]?.name || 'Nomvula Ngcobo', type: 'contribution', amount: 350, status: 'posted', reference: 'CS-0432', postedBy: 'Sipho Ndlovu' },
  { id: 'tx-2206', date: '2026-11-15', memberId: 'm-0003', memberName: members[2]?.name || 'Jabulani Maseko', type: 'interest_charge', amount: -240.5, status: 'posted', reference: 'IC-0118', postedBy: 'System — Interest Run' },
  { id: 'tx-2207', date: '2026-11-12', memberId: 'm-0042', memberName: 'Thandi Mokoena', type: 'loan_repayment', amount: 850, status: 'posted', reference: 'LR-1187', postedBy: 'Sipho Ndlovu' },
  { id: 'tx-2208', date: '2026-11-05', memberId: 'm-0019', memberName: members[18]?.name || 'Tebogo Radebe', type: 'adjustment', amount: 150, status: 'posted', reference: 'AD-0027', postedBy: 'Nomsa Dlamini', note: 'Correction: short-posted October contribution' },
  { id: 'tx-2209', date: '2026-11-03', memberId: 'm-0011', memberName: members[10]?.name || 'Tshepo Zwane', type: 'reversal', amount: -350, status: 'posted', reference: 'RV-0091', postedBy: 'Sipho Ndlovu', note: 'Reversal of duplicate October contribution' },
  { id: 'tx-2210', date: '2026-10-28', memberId: 'm-0005', memberName: members[4]?.name || 'Lerato Nkosi', type: 'loan_repayment', amount: 640, status: 'reversed', reference: 'LR-1170', postedBy: 'Sipho Ndlovu' },
]

export const payrollRuns = [
  { id: 'PR-2026-11', period: '2026-11', status: 'processed', members: 118, totalDeducted: 47850, failures: 0, processedAt: '2026-11-25' },
  { id: 'PR-2026-10', period: '2026-10', status: 'processed', members: 117, totalDeducted: 47320, failures: 1, processedAt: '2026-10-25' },
  { id: 'PR-2026-09', period: '2026-09', status: 'processed', members: 116, totalDeducted: 46890, failures: 0, processedAt: '2026-09-25' },
  { id: 'PR-2026-08', period: '2026-08', status: 'processed', members: 114, totalDeducted: 45980, failures: 2, processedAt: '2026-08-25' },
  { id: 'PR-2026-07', period: '2026-07', status: 'processed', members: 113, totalDeducted: 45410, failures: 1, processedAt: '2026-07-25' },
  { id: 'PR-2026-06', period: '2026-06', status: 'processed', members: 111, totalDeducted: 44320, failures: 0, processedAt: '2026-06-25' },
]

export const monthlyTotals = [
  { date: '2026-06-01', value: 41200 },
  { date: '2026-07-01', value: 42650 },
  { date: '2026-08-01', value: 45980 },
  { date: '2026-09-01', value: 46890 },
  { date: '2026-10-01', value: 47320 },
  { date: '2026-11-01', value: 47850 },
]

export const users = [
  { id: 'u-sys', name: 'Nomsa Dlamini', email: 'nomsa.dlamini@savingsclub.co.za', role: 'system_admin', status: 'active', lastActive: '2026-12-11' },
  { id: 'u-admin', name: 'Sipho Ndlovu', email: 'sipho.ndlovu@savingsclub.co.za', role: 'club_admin', status: 'active', lastActive: '2026-12-11', memberNumber: 'SC-00007' },
  { id: 'u-admin2', name: 'Rethabile Molefe', email: 'rethabile.molefe@savingsclub.co.za', role: 'club_admin', status: 'active', lastActive: '2026-12-09', memberNumber: 'SC-00019' },
  { id: 'u-member', name: 'Thandi Mokoena', email: 'thandi.mokoena@example.com', role: 'member', status: 'active', lastActive: '2026-12-10', memberNumber: 'SC-00042' },
]

export const auditLog = [
  { id: 'a-01', at: '2026-11-25T08:12', actor: 'System — Payroll Import', action: 'Processed payroll run PR-2026-11', entity: 'payroll_run PR-2026-11' },
  { id: 'a-02', at: '2026-11-24T14:05', actor: 'Sipho Ndlovu', action: 'Approved loan application LA-0102', entity: 'loan_application LA-0102' },
  { id: 'a-03', at: '2026-11-20T10:41', actor: 'Sipho Ndlovu', action: 'Disbursed loan L-0014-02', entity: 'loan L-0014-02' },
  { id: 'a-04', at: '2026-11-18T09:15', actor: 'Sipho Ndlovu', action: 'Rejected loan application LA-0101 — term above maximum', entity: 'loan_application LA-0101' },
  { id: 'a-05', at: '2026-11-05T11:32', actor: 'Nomsa Dlamini', action: 'Posted adjustment AD-0027', entity: 'transaction AD-0027' },
]

export const notifications = [
  { id: 'n-01', message: 'Your loan repayment of R 850,00 was received and posted to Loan L-0042-01.', date: '2026-12-10T09:14', read: false },
  { id: 'n-02', message: 'Payroll deduction for November 2026 was posted to your savings account.', date: '2026-11-25T08:15', read: false },
  { id: 'n-03', message: 'Your savings balance statement for October 2026 is available.', date: '2026-11-02T12:00', read: true },
  { id: 'n-04', message: 'Loan L-0042-01 was disbursed. First instalment is due 02/10/2026.', date: '2026-09-15T10:05', read: true },
]
