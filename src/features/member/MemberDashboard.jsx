import { Link } from 'react-router-dom'
import {
  PiggyBank, Wallet, Landmark, CalendarClock, ArrowRight, Bell,
} from 'lucide-react'
import { PageHeader } from '../shared/PageHeader'
import {
  StatCard, Card, CardHeader, CardBody, CardFooter, StatusPill, Money, Button, Badge,
} from '../../components/ui'
import { NotificationPanel } from '../../components/ui/NotificationPanel'
import { AreaChart } from '../../components/charts'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { currentMember, savingsTransactions, memberLoan } from '../../data'
import { nextRepaymentDate } from '../../domain/loans'
import { formatCurrency, formatDate } from '../../lib/format'
import { TRANSACTION_TYPE_LABELS } from '../../lib/constants'

/** Member savings contribution history, newest last for the chart. */
function contributionSeries() {
  return savingsTransactions
    .filter((t) => t.type === 'payroll_deduction' && t.status === 'posted')
    .map((t) => ({ date: t.date, value: t.amount }))
    .reverse()
}

export function MemberDashboard() {
  const { user } = useAuth()
  const { notifications } = useData()
  const member = currentMember
  const totalContributions = savingsTransactions
    .filter((t) => t.type === 'payroll_deduction' && t.status === 'posted')
    .reduce((sum, t) => sum + t.amount, 0)
  const nextDue = nextRepaymentDate(memberLoan)
  const unread = notifications.filter((n) => !n.read).length
  const recent = savingsTransactions.slice(0, 6)

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${user?.name?.split(' ')[0] || 'Member'}`}
        description={`Member ${member.memberNumber} · ${member.department} · Your account at a glance.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Savings balance" value={formatCurrency(member.savingsBalance)} icon={PiggyBank} delta="Growing monthly" deltaTone="positive" />
        <StatCard label="Total contributions" value={formatCurrency(totalContributions + 24500)} icon={Wallet} hint="Since joining 01/03/2022" />
        <StatCard
          label="Outstanding loan balance"
          value={member.activeLoanBalance > 0 ? formatCurrency(member.activeLoanBalance) : 'None'}
          icon={Landmark}
          hint={member.activeLoanBalance > 0 ? `Loan ${memberLoan.id}` : 'No active loan'}
          deltaTone={member.activeLoanBalance > 0 ? 'neutral' : 'positive'}
        />
        <StatCard
          label="Next repayment"
          value={member.activeLoanBalance > 0 ? formatCurrency(memberLoan.instalment) : '—'}
          icon={CalendarClock}
          hint={member.activeLoanBalance > 0 && nextDue ? `Due ${formatDate(nextDue)}` : 'No repayment scheduled'}
        />
      </div>

      {member.activeLoanBalance > 0 && nextDue && (
        <Card>
          <CardBody className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">
                Loan {memberLoan.id} — {memberLoan.termMonths}-month term at {memberLoan.rate}%
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Monthly instalment of {formatCurrency(memberLoan.instalment)} due on {formatDate(nextDue)}.
                Repayments are posted by club administrators.
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-wide text-slate-400">Remaining balance</p>
              <Money amount={member.activeLoanBalance} bold className="text-lg" />
            </div>
            <Link to="/member/loans" className="shrink-0">
              <Button variant="secondary" size="sm" icon={ArrowRight}>View loan</Button>
            </Link>
          </CardBody>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="My savings contributions"
            subtitle="Payroll deductions posted to your account"
          />
          <CardBody>
            <AreaChart
              data={contributionSeries()}
              height={180}
              ariaLabel="Your contributions chart"
            />
          </CardBody>
          <CardFooter>
            <Link to="/member/savings">
              <Button variant="secondary" size="sm" icon={ArrowRight}>Full savings history</Button>
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader
            title="Notifications"
            subtitle="Payments and loan updates"
            action={
              unread > 0 ? (
                <Badge tone="success" dot>{unread} new</Badge>
              ) : undefined
            }
          />
          <NotificationPanel notifications={notifications} maxHeight="max-h-72" />
          <CardFooter>
            <Link to="/member/notifications">
              <Button variant="secondary" size="sm" icon={Bell}>All notifications</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Recent account transactions"
          subtitle="Your most recent postings — read-only; only administrators may post or correct transactions"
          action={
            <Link to="/member/savings">
              <Button variant="secondary" size="sm">View all</Button>
            </Link>
          }
        />
        <CardBody className="px-0 py-0">
          <ul className="divide-y divide-slate-100">
            {recent.map((t) => (
              <li key={t.id} className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 px-5 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-900">{TRANSACTION_TYPE_LABELS[t.type]}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.description} · {formatDate(t.date)}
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
