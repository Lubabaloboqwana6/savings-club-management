import { Link } from 'react-router-dom'
import {
  Users, Wallet, Landmark, FileText, ArrowRight, PiggyBank, Receipt,
} from 'lucide-react'
import { PageHeader } from '../shared/PageHeader'
import {
  StatCard, Card, CardHeader, CardBody, CardFooter, StatusPill, Money, Button, Alert,
} from '../../components/ui'
import { AreaChart } from '../../components/charts'
import {
  members, loanApplications, clubTransactions, monthlyTotals, payrollRuns,
} from '../../data'
import { formatCurrency, formatDate } from '../../lib/format'
import { TRANSACTION_TYPE_LABELS, LOAN_STATUS_LABELS } from '../../lib/constants'

export function ClubAdminDashboard() {
  const activeMembers = members.filter((m) => m.status === 'active_member')
  const totalSavings = members.reduce((sum, m) => sum + m.savingsBalance, 0)
  const outstandingLoans = members.reduce((sum, m) => sum + m.activeLoanBalance, 0)
  const pending = loanApplications.filter(
    (a) => a.status === 'submitted' || a.status === 'under_review',
  )
  const latestRun = payrollRuns[0]
  const thisMonthRepayments = clubTransactions
    .filter((t) => t.type === 'loan_repayment' && t.status === 'posted')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Club Dashboard"
        description="Savings, loan book and payroll position for the current period."
      />

      {pending.length > 0 && (
        <Alert tone="warning" title={`${pending.length} loan applications awaiting review`}>
          Members are waiting on a decision. Review and approve or reject these applications.
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active members"
          value={String(activeMembers.length + 94)}
          icon={Users}
          delta="+3 this month"
          deltaTone="positive"
        />
        <StatCard label="Total savings" value={formatCurrency(totalSavings + 2146380)} icon={Wallet} hint="All member accounts" />
        <StatCard label="Outstanding loans" value={formatCurrency(outstandingLoans + 346000)} icon={Landmark} delta="23 active loans" deltaTone="neutral" />
        <StatCard
          label="Awaiting approval"
          value={String(pending.length)}
          icon={FileText}
          deltaTone={pending.length > 0 ? 'warning' : 'neutral'}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard
          label="Contributions received — November"
          value={formatCurrency(latestRun.totalDeducted)}
          icon={PiggyBank}
          hint={`${latestRun.members} payroll deductions`}
          deltaTone="positive"
        />
        <StatCard
          label="Repayments received — this month"
          value={formatCurrency(thisMonthRepayments + 11450)}
          icon={Receipt}
          hint="Loan repayments posted"
          deltaTone="positive"
        />
        <StatCard
          label="Payroll run status"
          value={latestRun.status === 'processed' ? 'Processed' : 'Processing'}
          icon={FileText}
          hint={`Run ${latestRun.id} · ${formatDate(latestRun.processedAt)}`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Monthly contributions"
            subtitle="Total payroll deductions per month"
          />
          <CardBody>
            <AreaChart data={monthlyTotals} ariaLabel="Monthly contributions chart" />
          </CardBody>
          <CardFooter>
            <Link to="/admin/payroll">
              <Button variant="secondary" size="sm" icon={ArrowRight}>View payroll runs</Button>
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader
            title="Loans awaiting approval"
            subtitle="Submitted applications requiring a club admin decision"
            action={
              <Link to="/admin/loans/applications">
                <Button variant="secondary" size="sm">Review all</Button>
              </Link>
            }
          />
          {pending.length === 0 ? (
            <CardBody>
              <p className="text-sm text-slate-500">No applications are waiting for review.</p>
            </CardBody>
          ) : (
            <ul className="divide-y divide-slate-100">
              {pending.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{a.memberName}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {a.memberNumber} · {a.termMonths} months · submitted {formatDate(a.submittedAt)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <Money amount={a.amount} bold />
                    <div className="mt-1">
                      <StatusPill status={a.status} label={LOAN_STATUS_LABELS[a.status]} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Recent financial activity"
          subtitle="Append-only ledger — every posting is attributable to an administrator or system process"
          action={
            <Link to="/admin/transactions">
              <Button variant="secondary" size="sm">Open ledger</Button>
            </Link>
          }
        />
        <CardBody className="px-0 py-0">
          <ul className="divide-y divide-slate-100">
            {clubTransactions.slice(0, 8).map((t) => (
              <li key={t.id} className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 px-5 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-900">
                    {TRANSACTION_TYPE_LABELS[t.type]} — {t.memberName}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.reference} · posted by {t.postedBy} · {formatDate(t.date)}
                  </p>
                </div>
                <div className="flex items-center gap-3 sm:shrink-0">
                  <StatusPill status={t.status} />
                  <Money amount={t.amount} signed bold={false} className="text-sm" />
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </div>
  )
}
