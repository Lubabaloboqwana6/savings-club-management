import { useState } from 'react'
import {
  Wallet, Users, Landmark, TrendingUp, SearchX, Trash2, Info,
} from 'lucide-react'
import { PageHeader } from '../../features/shared/PageHeader'
import {
  Card, CardHeader, CardBody, CardFooter, Button, IconButton, Badge, StatusPill,
  StatCard, Alert, Money, EmptyState, DataTable, MiniTable, Avatar, Modal, ConfirmDialog,
  FormField, TextInput, NumberInput, SelectInput, TextArea, Toggle, Checkbox,
  SearchBar, FilterSelect, Skeleton, TableSkeleton,
} from '../../components/ui'
import { AreaChart, BarList, DonutChart } from '../../components/charts'
import { monthlyTotals, members } from '../../data'
import { formatCurrency, formatDate, formatMemberNumber } from '../../lib/format'

export function DesignSystemPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [toggleOn, setToggleOn] = useState(true)
  const [checked, setChecked] = useState(true)

  return (
    <div className="space-y-8">
      <PageHeader
        title="Design System"
        description="Reference sheet of the reusable components and visual language used across the Savings Club Management System. Internal reference page for the build."
      />

      {/* Colors */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Colour palette</h2>
        <Card>
          <CardBody className="space-y-4">
            {[
              ['Navy — primary', ['bg-navy-900', 'bg-navy-700', 'bg-navy-500', 'bg-navy-200', 'bg-navy-50']],
              ['Green — positive / success', ['bg-green-700', 'bg-green-500', 'bg-green-300', 'bg-green-100', 'bg-green-50']],
              ['Amber — warning', ['bg-amber-700', 'bg-amber-500', 'bg-amber-300', 'bg-amber-100', 'bg-amber-50']],
              ['Red — negative / danger', ['bg-red-700', 'bg-red-500', 'bg-red-300', 'bg-red-100', 'bg-red-50']],
              ['Slate — neutral text & surfaces', ['bg-slate-900', 'bg-slate-600', 'bg-slate-300', 'bg-slate-100', 'bg-white border border-slate-200']],
            ].map(([label, swatches]) => (
              <div key={label} className="flex items-center gap-3">
                <p className="w-56 shrink-0 text-xs text-slate-600">{label}</p>
                <div className="flex gap-2 flex-wrap">
                  {swatches.map((sw, i) => (
                    <div key={i} className={`h-9 w-14 rounded-md ${sw}`} />
                  ))}
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </section>

      {/* Typography */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Typography</h2>
        <Card>
          <CardBody className="space-y-3">
            <p className="text-lg font-semibold text-slate-900">Page heading — 18px semibold</p>
            <p className="text-sm font-semibold text-slate-900">Section heading — 14px semibold</p>
            <p className="text-sm text-slate-600">
              Body text — 14px regular with relaxed line height for readability across long financial copy.
            </p>
            <p className="text-xs text-slate-500">Secondary note — 12px, used for hints, captions and table meta.</p>
            <p className="text-sm tabular-nums font-semibold text-slate-900">
              Tabular figures for money: {formatCurrency(1234567.89)}
            </p>
          </CardBody>
        </Card>
      </section>

      {/* Stat cards */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Statistic cards</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total savings" value={formatCurrency(2384600)} icon={Wallet} delta="+2,4% vs Oct" deltaTone="positive" hint="November 2026" />
          <StatCard label="Active members" value="118" icon={Users} delta="+3 this month" deltaTone="positive" />
          <StatCard label="Loan book" value={formatCurrency(412300)} icon={Landmark} delta="23 active loans" deltaTone="neutral" />
          <StatCard label="Arrears" value={formatCurrency(8450)} icon={TrendingUp} delta="2 members" deltaTone="negative" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Loading state" value={<Skeleton className="h-7 w-28" />} />
          <StatCard label="Skeleton example" value={<Skeleton className="h-7 w-20" />} hint={<Skeleton className="h-3 w-24 inline-block" />} />
          <StatCard label="Static value" value={formatCurrency(0)} hint="Zero state" />
          <StatCard label="No delta" value="118" />
        </div>
      </section>

      {/* Charts */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Charts (dependency-free SVG)</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader title="Monthly contributions" subtitle="Total payroll deductions per month" />
            <CardBody>
              <AreaChart data={monthlyTotals} ariaLabel="Monthly contributions line chart" />
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Loan book by status" subtitle="Outstanding balances per loan status" />
            <CardBody>
              <BarList
                items={[
                  { label: 'Active', value: 268400, tone: 'bg-green-500' },
                  { label: 'Approved — awaiting disbursement', value: 78500, tone: 'bg-navy-500' },
                  { label: 'Under review', value: 48000, tone: 'bg-amber-500' },
                  { label: 'Settled (year to date)', value: 15400, tone: 'bg-slate-400' },
                ]}
              />
            </CardBody>
            <CardFooter>
              <DonutChart
                items={[
                  { label: 'Savings pool', value: 2384600, color: '#274773' },
                  { label: 'Loans outstanding', value: 412300, color: '#2e9a6b' },
                  { label: 'Reserve', value: 96200, color: '#fbbf24' },
                ]}
                centerLabel="Club funds"
                centerValue={formatCurrency(2893100)}
              />
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Tables */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Data tables</h2>
        <Card>
          <CardHeader
            title="Members register (sample)"
            subtitle="Sortable, searchable, filterable table with pagination"
          />
          <DataTable
            columns={[
              {
                key: 'name',
                header: 'Member',
                render: (m) => (
                  <div className="flex items-center gap-2.5">
                    <Avatar name={m.name} size="sm" />
                    <div>
                      <p className="font-medium text-slate-900">{m.name}</p>
                      <p className="text-[11px] text-slate-500">{formatMemberNumber(m.memberNumber.slice(3))}</p>
                    </div>
                  </div>
                ),
                sortValue: (m) => m.name,
                sortable: true,
              },
              { key: 'department', header: 'Department' },
              {
                key: 'savingsBalance',
                header: 'Savings balance',
                align: 'right',
                render: (m) => <Money amount={m.savingsBalance} bold />,
                sortValue: (m) => m.savingsBalance,
                sortable: true,
              },
              {
                key: 'activeLoanBalance',
                header: 'Loan balance',
                align: 'right',
                render: (m) => (m.activeLoanBalance > 0 ? <Money amount={m.activeLoanBalance} /> : <span className="text-slate-400">—</span>),
              },
              {
                key: 'status',
                header: 'Status',
                render: (m) => (
                  <StatusPill
                    status={m.status}
                    label={m.status === 'active_member' ? 'Active' : 'Suspended'}
                  />
                ),
              },
              { key: 'joinedAt', header: 'Joined', render: (m) => formatDate(m.joinedAt) },
            ]}
            rows={members}
            searchable
            searchPlaceholder="Search members…"
            filters={[
              {
                key: 'status',
                label: 'Status',
                options: [
                  { value: 'all', label: 'All' },
                  { value: 'active_member', label: 'Active' },
                  { value: 'suspended', label: 'Suspended' },
                ],
              },
            ]}
            pageSize={6}
          />
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader title="Mini table" subtitle="Compact summary lists" />
            <CardBody className="px-0 py-0">
              <MiniTable
                columns={[
                  { key: 'label', header: 'Payroll period' },
                  { key: 'members', header: 'Members', align: 'right' },
                  { key: 'total', header: 'Total deducted', align: 'right' },
                  {
                    key: 'status',
                    header: 'Status',
                    render: (r) => <StatusPill status={r.status} label={r.status === 'processed' ? 'Processed' : 'Processing'} />,
                  },
                ]}
                rows={[
                  { id: 1, label: 'November 2026', members: 118, total: 47850, status: 'processed' },
                  { id: 2, label: 'October 2026', members: 117, total: 47320, status: 'processed' },
                  { id: 3, label: 'September 2026', members: 116, total: 46890, status: 'processed' },
                ]}
              />
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Table skeleton (loading)" subtitle="Shown while data loads" />
            <TableSkeleton rows={4} cols={4} />
          </Card>
        </div>

        <Card>
          <CardHeader title="Empty state" subtitle="What tables show when there are no rows" />
          <EmptyState
            title="No transactions found"
            message="No financial transactions match the current filters. Adjust your search or clearing filters may help."
            action={<Button variant="secondary" size="sm" icon={SearchX}>Clear filters</Button>}
          />
        </Card>
      </section>

      {/* Buttons & badges */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Buttons & badges</h2>
        <Card>
          <CardBody className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button>Approve loan</Button>
              <Button variant="secondary">View statement</Button>
              <Button variant="success">Post repayment</Button>
              <Button variant="danger">Reject application</Button>
              <Button variant="dangerOutline" icon={Trash2}>Reverse transaction</Button>
              <Button variant="ghost">Cancel</Button>
              <Button disabled>Disabled</Button>
              <Button size="sm">Small button</Button>
              <Button size="lg">Large button</Button>
              <IconButton icon={Info} label="More information" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="navy">Navy</Badge>
              <Badge tone="success" dot>Posted</Badge>
              <Badge tone="warning" dot>Under review</Badge>
              <Badge tone="danger" dot>Reversed</Badge>
              <Badge tone="info" dot>Submitted</Badge>
              <Badge tone="neutral">Settled</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {['submitted', 'under_review', 'approved', 'active', 'settled', 'rejected'].map((s) => (
                <StatusPill key={s} status={s} />
              ))}
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Forms */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Forms & inputs</h2>
        <Card>
          <CardBody className="grid gap-5 sm:grid-cols-2">
            <FormField label="Member name" htmlFor="ds-name" required hint="As registered with the club">
              <TextInput id="ds-name" placeholder="e.g. Thandi Mokoena" />
            </FormField>
            <FormField label="Monthly contribution (ZAR)" htmlFor="ds-amount" hint="Fixed amount deducted via payroll">
              <NumberInput id="ds-amount" placeholder="350,00" />
            </FormField>
            <FormField label="Loan interest method" htmlFor="ds-method" required>
              <SelectInput
                id="ds-method"
                options={[
                  { value: 'reducing_balance', label: 'Reducing balance' },
                  { value: 'flat_rate', label: 'Flat rate' },
                ]}
              />
            </FormField>
            <FormField label="Rejection reason" htmlFor="ds-reason" error="A reason is required when rejecting an application">
              <TextArea id="ds-reason" placeholder="Explain the decision…" />
            </FormField>
            <div className="space-y-3">
              <Toggle checked={toggleOn} onChange={setToggleOn} label="Require dual approval above R 20 000" />
              <Checkbox checked={checked} onChange={setChecked} label="Notify the member of the outcome" />
            </div>
            <FormField label="Search & filter" htmlFor="ds-search">
              <div className="space-y-3">
                <SearchBar value={query} onChange={setQuery} onClear={() => setQuery('')} placeholder="Search transactions…" />
                <FilterSelect
                  label="Period"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[
                    { value: 'all', label: 'All periods' },
                    { value: 'nov', label: 'November 2026' },
                    { value: 'oct', label: 'October 2026' },
                  ]}
                />
              </div>
            </FormField>
          </CardBody>
        </Card>
      </section>

      {/* Alerts */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Alerts</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <Alert tone="info" title="Payroll import pending">The November 2026 payroll file has not yet been imported.</Alert>
          <Alert tone="success" title="Repayment posted">R 850,00 was posted to Loan L-0042-01.</Alert>
          <Alert tone="warning" title="Arrears detected">2 members have repayments more than 30 days overdue.</Alert>
          <Alert tone="danger" title="Reversal required">Transaction PR-2026-07 was posted twice and must be reversed.</Alert>
        </div>
      </section>

      {/* Modals */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Dialogs</h2>
        <Card>
          <CardBody className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(true)}>Open form dialog</Button>
            <Button variant="dangerOutline" onClick={() => setConfirmOpen(true)}>Open confirmation dialog</Button>
          </CardBody>
        </Card>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Review loan application LA-0105"
        subtitle="Submitted 08/12/2026 by SC-00004"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => setModalOpen(false)}>Reject</Button>
            <Button variant="success" onClick={() => setModalOpen(false)}>Approve</Button>
          </>
        }
      >
        <div className="space-y-3 text-sm">
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Requested amount</span>
            <Money amount={15000} bold />
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <span className="text-slate-500">Term</span>
            <span className="font-medium text-slate-900">12 months</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Member savings balance</span>
            <Money amount={21400} />
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
        tone="danger"
        title="Reverse this transaction?"
        message="A reversal creates a new linked record. The original transaction stays in the ledger and is marked as reversed. This action is recorded in the audit log."
        confirmLabel="Post reversal"
      />
    </div>
  )
}
