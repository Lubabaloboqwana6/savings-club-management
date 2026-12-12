import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, History, PiggyBank, Landmark, Wallet } from 'lucide-react'
import { PageHeader } from '../shared/PageHeader'
import {
  Card, CardHeader, CardBody, Button, StatusPill, Money, Avatar, Modal, Alert,
  FormField, TextInput, NumberInput, SelectInput, Badge, useToast,
} from '../../components/ui'
import { DataTable } from '../../components/ui/DataTable'
import {
  getMemberById, getChangeHistory, updateMember,
} from '../../data/membersRepository'
import { savingsTransactions, memberLoan, loanApplications } from '../../data'
import { useAuth } from '../../context/AuthContext'
import { formatCurrency, formatDate, formatMemberNumber } from '../../lib/format'
import { TRANSACTION_TYPE_LABELS, LOAN_STATUS_LABELS } from '../../lib/constants'

const DEPARTMENTS = [
  'Warehouse Operations',
  'Drivers & Fleet',
  'Administration',
  'Maintenance',
  'Dispatch',
]

const STATUS_OPTIONS = [
  { value: 'active_member', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'suspended', label: 'Suspended' },
]

const EMPLOYMENT_OPTIONS = [
  { value: 'employed', label: 'Employed' },
  { value: 'left_employer', label: 'Left employer' },
]

const STATUS_LABELS = {
  active_member: 'Active',
  inactive: 'Inactive',
  suspended: 'Suspended',
}

export function MemberProfilePage() {
  const { memberId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const toast = useToast()
  const [tick, setTick] = useState(0)
  const [editOpen, setEditOpen] = useState(false)

  const member = useMemo(() => {
    void tick
    return getMemberById(memberId)
  }, [memberId, tick])

  const history = useMemo(() => getChangeHistory(memberId), [memberId, tick])

  const memberTransactions = useMemo(
    () => savingsTransactions.filter((t) => t.memberId === memberId),
    [memberId],
  )
  const memberApplications = useMemo(
    () => loanApplications.filter((a) => a.memberId === memberId),
    [memberId],
  )
  const contributions = memberTransactions.filter((t) =>
    ['payroll_deduction', 'contribution', 'reversal'].includes(t.type),
  )
  const loanRelated = memberTransactions.filter((t) =>
    ['loan_disbursement', 'loan_repayment', 'interest_charge'].includes(t.type),
  )
  const hasLoan = member?.activeLoanBalance > 0 || memberApplications.length > 0

  if (!member) {
    return (
      <div className="space-y-6">
        <PageHeader title="Member not found" />
        <Card>
          <CardBody>
            <p className="text-sm text-slate-600">
              No member exists with this reference. It may have been mistyped or the record may
              have been removed from the demonstration data.
            </p>
            <Link to="/admin/members" className="inline-block mt-4">
              <Button variant="secondary" icon={ArrowLeft}>Back to members</Button>
            </Link>
          </CardBody>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/admin/members"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to members
        </Link>
        <PageHeader
          title={member.name}
          description={`${formatMemberNumber(member.memberNumber.slice(3))} · ${member.employeeId} · ${member.department}`}
          actions={
            <Button variant="secondary" icon={Pencil} onClick={() => setEditOpen(true)}>
              Edit details
            </Button>
          }
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader title="Member information" subtitle="Details on record with the club" />
          <CardBody>
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={member.name} size="lg" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{member.name}</p>
                <div className="mt-1">
                  <StatusPill status={member.status} label={STATUS_LABELS[member.status]} />
                </div>
              </div>
            </div>
            <dl className="space-y-2.5 text-sm">
              <InfoRow label="Member ID" value={formatMemberNumber(member.memberNumber.slice(3))} />
              <InfoRow label="Employee number" value={member.employeeId} />
              <InfoRow label="Contact number" value={member.phone || '—'} />
              <InfoRow label="Email address" value={member.email || '—'} />
              <InfoRow
                label="Employment status"
                value={member.employmentStatus === 'left_employer' ? 'Left employer' : 'Employed'}
              />
              <InfoRow label="Membership start" value={formatDate(member.joinedAt)} />
              <InfoRow
                label="Monthly contribution"
                value={<Money amount={member.monthlyContribution} bold />}
              />
            </dl>
          </CardBody>
        </Card>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <PiggyBank className="w-3.5 h-3.5" aria-hidden="true" /> Savings balance
              </div>
              <Money amount={member.savingsBalance} bold className="text-xl block mt-1.5" />
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Landmark className="w-3.5 h-3.5" aria-hidden="true" /> Loan balance
              </div>
              {member.activeLoanBalance > 0 ? (
                <Money amount={member.activeLoanBalance} bold className="text-xl block mt-1.5" />
              ) : (
                <p className="text-xl font-semibold text-slate-400 mt-1.5">None</p>
              )}
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Wallet className="w-3.5 h-3.5" aria-hidden="true" /> Loan applications
              </div>
              <p className="text-xl font-semibold text-slate-900 mt-1.5 tabular-nums">
                {memberApplications.length}
              </p>
            </Card>
          </div>

          {hasLoan && memberLoan.memberId === memberId && (
            <Card>
              <CardHeader
                title={`Loan ${memberLoan.id}`}
                subtitle={`${LOAN_STATUS_LABELS[memberLoan.status]} · ${memberLoan.interestMethod === 'reducing_balance' ? 'Reducing balance' : 'Flat rate'} interest at ${memberLoan.rate}%`}
              />
              <CardBody className="grid gap-3 sm:grid-cols-4">
                <LoanFact label="Principal" value={<Money amount={memberLoan.principal} />} />
                <LoanFact label="Monthly instalment" value={<Money amount={memberLoan.instalment} />} />
                <LoanFact label="Repaid to date" value={<Money amount={memberLoan.totalRepaid} />} />
                <LoanFact label="Outstanding" value={<Money amount={memberLoan.balance} bold />} />
              </CardBody>
            </Card>
          )}
        </div>
      </div>

      <Card>
        <CardHeader
          title="Financial history"
          subtitle="Append-only ledger for this member — corrections appear as reversals or adjustments, never edits"
        />
        <HistoryTabs
          memberId={memberId}
          contributions={contributions}
          loanRelated={loanRelated}
          transactions={memberTransactions}
          applications={memberApplications}
        />
      </Card>

      <Card>
        <CardHeader
          title="Change history"
          subtitle="Every change to this member's record, by whom and when"
          action={<Badge tone="neutral" dot>{history.length} recorded</Badge>}
        />
        {history.length === 0 ? (
          <CardBody>
            <p className="text-sm text-slate-500">
              No changes recorded yet. Edits made on this page will appear here.
            </p>
          </CardBody>
        ) : (
          <CardBody className="px-0 py-0">
            <ul className="divide-y divide-slate-100">
              {history.map((entry) => (
                <li key={entry.id} className="flex items-start gap-3 px-5 py-3">
                  <History className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-900">
                      <span className="font-medium">{entry.field}</span> changed from{' '}
                      <span className="text-slate-600">{entry.from}</span> to{' '}
                      <span className="text-slate-600">{entry.to}</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      by {entry.actor} · {formatDate(entry.at)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardBody>
        )}
      </Card>

      <EditMemberModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        member={member}
        actor={user?.name || 'Club Administrator'}
        onSaved={(count) => {
          setTick((t) => t + 1)
          setEditOpen(false)
          toast.push(
            count === 1
              ? '1 change saved and recorded in the member history.'
              : `${count} changes saved and recorded in the member history.`,
          )
        }}
      />
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-xs text-slate-500 shrink-0">{label}</dt>
      <dd className="text-sm text-slate-900 text-right font-medium truncate">{value}</dd>
    </div>
  )
}

function LoanFact({ label, value }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-0.5 text-sm">{value}</p>
    </div>
  )
}

const TAB_DEFS = [
  { key: 'contributions', label: 'Contribution history' },
  { key: 'savings', label: 'Savings history' },
  { key: 'loans', label: 'Loan history' },
]

function HistoryTabs({ memberId, contributions, loanRelated, transactions, applications }) {
  const [tab, setTab] = useState('contributions')

  const columnsByTab = {
    contributions: [
      { key: 'date', header: 'Date', render: (t) => formatDate(t.date) },
      { key: 'description', header: 'Description' },
      { key: 'reference', header: 'Reference' },
      {
        key: 'status',
        header: 'Status',
        render: (t) => <StatusPill status={t.status} />,
      },
      {
        key: 'amount',
        header: 'Amount',
        align: 'right',
        render: (t) => <Money amount={t.amount} signed />,
      },
    ],
    savings: [
      { key: 'date', header: 'Date', render: (t) => formatDate(t.date) },
      { key: 'type', header: 'Type', render: (t) => TRANSACTION_TYPE_LABELS[t.type] },
      { key: 'description', header: 'Description' },
      { key: 'status', header: 'Status', render: (t) => <StatusPill status={t.status} /> },
      { key: 'amount', header: 'Amount', align: 'right', render: (t) => <Money amount={t.amount} signed /> },
    ],
    loans: [
      { key: 'date', header: 'Date', render: (t) => formatDate(t.date) },
      { key: 'type', header: 'Type', render: (t) => TRANSACTION_TYPE_LABELS[t.type] },
      { key: 'reference', header: 'Reference' },
      { key: 'status', header: 'Status', render: (t) => <StatusPill status={t.status} /> },
      { key: 'amount', header: 'Amount', align: 'right', render: (t) => <Money amount={t.amount} signed /> },
    ],
  }

  const rowsByTab = {
    contributions,
    savings: transactions,
    loans: loanRelated,
  }

  return (
    <div>
      <div className="flex gap-1 px-5 pt-3 border-b border-slate-100 overflow-x-auto" role="tablist">
        {TAB_DEFS.map((def) => (
          <button
            key={def.key}
            role="tab"
            aria-selected={tab === def.key}
            onClick={() => setTab(def.key)}
            className={`px-3.5 py-2 text-xs font-medium rounded-t-md border-b-2 transition-colors whitespace-nowrap
              ${tab === def.key
                ? 'border-navy-600 text-navy-700 bg-navy-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {def.label}
            <span className="ml-1.5 text-[10px] text-slate-400 tabular-nums">
              {rowsByTab[def.key].length}
            </span>
          </button>
        ))}
      </div>
      <DataTable
        columns={columnsByTab[tab]}
        rows={rowsByTab[tab]}
        keyField="id"
        pageSize={8}
        emptyTitle="No records in this history yet"
        emptyMessage="Postings will appear here once transactions are processed for this member."
      />
      {tab === 'loans' && applications.length > 0 && (
        <div className="px-5 py-3 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-700 mb-2">Loan applications</p>
          <ul className="space-y-1.5">
            {applications.map((a) => (
              <li key={a.id} className="flex items-center justify-between text-xs">
                <span className="text-slate-600">
                  {a.id} · {formatCurrency(a.amount)} over {a.termMonths} months ·{' '}
                  {formatDate(a.submittedAt)}
                </span>
                <StatusPill status={a.status} label={LOAN_STATUS_LABELS[a.status]} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function EditMemberModal({ open, onClose, member, actor, onSaved }) {
  const [form, setForm] = useState({
    name: member.name,
    email: member.email || '',
    phone: member.phone || '',
    department: member.department,
    employmentStatus: member.employmentStatus,
    monthlyContribution: String(member.monthlyContribution),
    status: member.status,
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setFieldErrors((e) => ({ ...e, [key]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitError('')
    const errors = {}
    if (!form.name.trim()) errors.name = 'Full name is required.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Enter a valid email address.'
    }
    if (form.phone && !/^0\d{9}$/.test(form.phone.replace(/\s/g, ''))) {
      errors.phone = 'Enter a valid South African contact number.'
    }
    if (!(Number(form.monthlyContribution) > 0)) {
      errors.monthlyContribution = 'Monthly contribution must be greater than zero.'
    }
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    try {
      const before = { ...member }
      const updated = updateMember(
        member.id,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          department: form.department,
          employmentStatus: form.employmentStatus,
          monthlyContribution: Number(form.monthlyContribution),
          status: form.status,
        },
        { actor },
      )
      const changed = Object.keys(form).filter(
        (k) => String(before[k] ?? '') !== String(updated[k] ?? ''),
      ).length
      onSaved(changed)
    } catch (err) {
      setSubmitError(err.message)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Edit ${member.name}`}
      subtitle={`${formatMemberNumber(member.memberNumber.slice(3))} · every change is recorded in the member's history`}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save changes</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {submitError && <Alert tone="danger">{submitError}</Alert>}
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Full name" htmlFor="edit-name" required error={fieldErrors.name}>
            <TextInput id="edit-name" value={form.name} onChange={(e) => setField('name', e.target.value)} />
          </FormField>
          <FormField label="Employee number" htmlFor="edit-employee" hint="Cannot be changed once allocated">
            <TextInput id="edit-employee" value={member.employeeId} disabled />
          </FormField>
          <FormField label="Email address" htmlFor="edit-email" error={fieldErrors.email}>
            <TextInput id="edit-email" type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} />
          </FormField>
          <FormField label="Contact number" htmlFor="edit-phone" error={fieldErrors.phone}>
            <TextInput id="edit-phone" value={form.phone} onChange={(e) => setField('phone', e.target.value)} />
          </FormField>
          <FormField label="Department" htmlFor="edit-dept">
            <SelectInput
              id="edit-dept"
              value={form.department}
              onChange={(e) => setField('department', e.target.value)}
              options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
            />
          </FormField>
          <FormField label="Employment status" htmlFor="edit-emp">
            <SelectInput
              id="edit-emp"
              value={form.employmentStatus}
              onChange={(e) => setField('employmentStatus', e.target.value)}
              options={EMPLOYMENT_OPTIONS}
            />
          </FormField>
          <FormField
            label="Monthly contribution (ZAR)"
            htmlFor="edit-contrib"
            required
            error={fieldErrors.monthlyContribution}
          >
            <NumberInput
              id="edit-contrib"
              value={form.monthlyContribution}
              onChange={(e) => setField('monthlyContribution', e.target.value)}
              min="0"
              step="0.01"
            />
          </FormField>
          <FormField label="Membership status" htmlFor="edit-status">
            <SelectInput
              id="edit-status"
              value={form.status}
              onChange={(e) => setField('status', e.target.value)}
              options={STATUS_OPTIONS}
            />
          </FormField>
        </div>
        <Alert tone="warning" title="Members with transactions are never deleted">
          To end a membership, set the status to Inactive. Their financial history remains in the
          ledger permanently.
        </Alert>
      </form>
    </Modal>
  )
}
