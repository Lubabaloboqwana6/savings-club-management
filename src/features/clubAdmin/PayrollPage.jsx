import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Receipt, Users, AlertTriangle, ArrowRight } from 'lucide-react'
import { PageHeader } from '../shared/PageHeader'
import {
  Card, CardHeader, CardBody, StatCard, StatusPill, Money, Avatar, Button,
} from '../../components/ui'
import { DataTable } from '../../components/ui/DataTable'
import { payrollRuns, clubTransactions } from '../../data'
import { getMembersForPayroll } from '../../data/membersRepository'
import { formatCurrency, formatDate, formatMonthYear } from '../../lib/format'

export function PayrollPage() {
  const [selectedRun, setSelectedRun] = useState(payrollRuns[0].id)
  const payrollMembers = useMemo(() => getMembersForPayroll(), [])

  const run = payrollRuns.find((r) => r.id === selectedRun) || payrollRuns[0]
  const runDeductions = clubTransactions.filter(
    (t) => t.type === 'payroll_deduction' && t.reference === run.id,
  )

  const totalMonthly = payrollMembers.reduce((sum, m) => sum + m.monthlyContribution, 0)
  const failing = payrollRuns.reduce((sum, r) => sum + r.failures, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll"
        description="Monthly payroll deduction runs for club contributions. Deduction posting is processed in a later phase — this view is read-only."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active payroll members" value={String(payrollMembers.length)} icon={Users} hint="Employed and active" />
        <StatCard label="Expected monthly total" value={formatCurrency(totalMonthly)} icon={Receipt} hint="Sum of member contributions" />
        <StatCard label="Latest run" value={formatMonthYear(`${run.period}-01`)} icon={Receipt} hint={`${run.members} deductions · ${formatDate(run.processedAt)}`} />
        <StatCard
          label="Failed deductions (6 months)"
          value={String(failing)}
          icon={AlertTriangle}
          deltaTone={failing > 0 ? 'warning' : 'neutral'}
          hint="Unresolved items for follow-up"
        />
      </div>

      <Card>
        <CardHeader
          title="Payroll runs"
          subtitle="One bulk deduction file per month, processed on the payroll day"
        />
        <DataTable
          columns={[
            { key: 'id', header: 'Run' },
            { key: 'period', header: 'Period', render: (r) => formatMonthYear(`${r.period}-01`) },
            { key: 'members', header: 'Members', align: 'right' },
            {
              key: 'totalDeducted',
              header: 'Total deducted',
              align: 'right',
              render: (r) => <Money amount={r.totalDeducted} bold />,
            },
            {
              key: 'failures',
              header: 'Failures',
              align: 'right',
              render: (r) =>
                r.failures > 0 ? (
                  <span className="text-amber-700 font-medium tabular-nums">{r.failures}</span>
                ) : (
                  <span className="text-slate-400 tabular-nums">0</span>
                ),
            },
            { key: 'processedAt', header: 'Processed', render: (r) => formatDate(r.processedAt) },
            {
              key: 'status',
              header: 'Status',
              render: (r) => <StatusPill status={r.status} label={r.status === 'processed' ? 'Processed' : 'Processing'} />,
            },
          ]}
          rows={payrollRuns}
          keyField="id"
          pageSize={6}
          onRowClick={(r) => setSelectedRun(r.id)}
        />
      </Card>

      <Card>
        <CardHeader
          title={`Deductions in ${formatMonthYear(`${run.period}-01`)} (${run.id})`}
          subtitle="Per-member deductions recorded for the selected payroll run"
        />
        {runDeductions.length === 0 ? (
          <CardBody>
            <p className="text-sm text-slate-500">
              No individual deduction postings recorded for this run in the demonstration data.
              The members below are enrolled for the next payroll run.
            </p>
          </CardBody>
        ) : (
          <CardBody className="px-0 py-0">
            <ul className="divide-y divide-slate-100">
              {runDeductions.map((t) => (
                <li key={t.id} className="flex items-center gap-3 px-5 py-3">
                  <Avatar name={t.memberName} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-900 truncate">{t.memberName}</p>
                    <p className="text-xs text-slate-500">{t.reference}</p>
                  </div>
                  <Money amount={t.amount} bold className="text-sm" />
                </li>
              ))}
            </ul>
          </CardBody>
        )}
        <CardBody className="border-t border-slate-100">
          <Link to="/admin/members">
            <Button variant="secondary" size="sm" icon={ArrowRight}>
              Review enrolled members
            </Button>
          </Link>
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Enrolled for next run"
          subtitle="Members who will be included in the upcoming payroll deduction file"
        />
        <DataTable
          columns={[
            {
              key: 'name',
              header: 'Member',
              render: (m) => (
                <div className="flex items-center gap-2.5">
                  <Avatar name={m.name} size="sm" />
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 truncate">{m.name}</p>
                    <p className="text-[11px] text-slate-500">{m.employeeId}</p>
                  </div>
                </div>
              ),
            },
            { key: 'department', header: 'Department' },
            {
              key: 'monthlyContribution',
              header: 'Monthly deduction',
              align: 'right',
              render: (m) => <Money amount={m.monthlyContribution} />,
            },
          ]}
          rows={payrollMembers}
          keyField="id"
          searchable
          searchPlaceholder="Search enrolled members…"
          pageSize={10}
          footerNote={`Total expected next run: ${formatCurrency(totalMonthly)}`}
        />
      </Card>
    </div>
  )
}
