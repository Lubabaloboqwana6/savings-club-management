import { Link } from 'react-router-dom'
import {
  Users, ShieldCheck, Activity, UserCog, Settings, ArrowRight, FileText, UserPlus,
} from 'lucide-react'
import { PageHeader } from '../shared/PageHeader'
import { StatCard, Card, CardHeader, CardBody, Badge, Button } from '../../components/ui'
import { auditLog, users, clubTransactions, loanApplications } from '../../data'
import { formatCurrency, formatDateTime } from '../../lib/format'
import { TRANSACTION_TYPE_LABELS } from '../../lib/constants'

const ROLE_BADGES = {
  system_admin: { tone: 'navy', label: 'System Administrator' },
  club_admin: { tone: 'info', label: 'Club Administrator' },
  member: { tone: 'neutral', label: 'Member' },
}

export function SystemAdminDashboard() {
  const admins = users.filter((u) => u.role !== 'member')
  const pendingApps = loanApplications.filter(
    (a) => a.status === 'submitted' || a.status === 'under_review',
  ).length

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Overview"
        description="Platform-wide view of accounts, administrators and recent system activity."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Registered members" value="118" icon={Users} delta="+3 this month" deltaTone="positive" />
        <StatCard label="Active administrators" value={String(admins.length)} icon={ShieldCheck} hint="1 system, 2 club" />
        <StatCard label="Loan applications pending" value={String(pendingApps)} icon={FileText} deltaTone={pendingApps > 0 ? 'warning' : 'neutral'} delta={pendingApps > 0 ? 'Awaiting club admin' : undefined} />
        <StatCard label="Transactions this month" value={String(clubTransactions.length)} icon={Activity} hint="Across all members" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Management shortcuts"
            subtitle="Jump to the most common administration tasks"
          />
          <CardBody className="grid gap-3 sm:grid-cols-2">
            <ShortcutLink to="/system/users" icon={UserCog} title="Users & Permissions" description="Manage accounts and roles" />
            <ShortcutLink to="/system/config" icon={Settings} title="System Configuration" description="Contributions, interest, payroll" />
            <ShortcutLink to="/system/users" icon={UserPlus} title="Invite administrator" description="Add a club administrator" />
            <ShortcutLink to="/design" icon={FileText} title="Design system" description="Component reference" />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Administrators" subtitle="Accounts with elevated access" />
          <CardBody className="px-0 py-0">
            <ul className="divide-y divide-slate-100">
              {admins.map((a) => (
                <li key={a.id} className="flex items-center gap-3 px-5 py-3">
                  <ShieldCheck className="w-4 h-4 text-navy-600 shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-900 truncate">{a.name}</p>
                    <p className="text-xs text-slate-500 truncate">{a.email}</p>
                  </div>
                  <Badge tone={ROLE_BADGES[a.role].tone}>{ROLE_BADGES[a.role].label}</Badge>
                </li>
              ))}
            </ul>
          </CardBody>
          <CardBody className="border-t border-slate-100">
            <Link to="/system/users">
              <Button variant="secondary" size="sm" icon={ArrowRight}>Manage users</Button>
            </Link>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Recent system activity"
          subtitle="Privileged actions recorded in the audit trail"
        />
        <CardBody className="px-0 py-0">
          <ul className="divide-y divide-slate-100">
            {auditLog.slice(0, 6).map((entry) => (
              <li key={entry.id} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-5 py-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-900">{entry.action}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {entry.actor} · {entry.entity}
                  </p>
                </div>
                <time className="text-xs text-slate-400 shrink-0 tabular-nums">
                  {formatDateTime(entry.at)}
                </time>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Latest financial transactions"
          subtitle="Posted by club administrators — read-only for the system administrator"
        />
        <CardBody className="px-0 py-0">
          <ul className="divide-y divide-slate-100">
            {clubTransactions.slice(0, 5).map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                  <p className="text-sm text-slate-900">{TRANSACTION_TYPE_LABELS[t.type]}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.memberName} · {t.reference}
                  </p>
                </div>
                <span className="text-sm font-medium tabular-nums text-slate-900 shrink-0">
                  {formatCurrency(t.amount)}
                </span>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </div>
  )
}

function ShortcutLink({ to, icon: Icon, title, description }) {
  return (
    <Link
      to={to}
      className="flex items-start gap-3 p-3.5 rounded-md border border-slate-200 hover:border-navy-300 hover:bg-navy-50/40 transition-colors group"
    >
      <span className="p-2 rounded-md bg-navy-50 text-navy-700 shrink-0">
        <Icon className="w-4 h-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-slate-900">{title}</span>
        <span className="block text-xs text-slate-500 mt-0.5">{description}</span>
      </span>
      <ArrowRight className="w-3.5 h-3.5 ml-auto mt-1 text-slate-300 group-hover:text-navy-600 shrink-0" aria-hidden="true" />
    </Link>
  )
}
