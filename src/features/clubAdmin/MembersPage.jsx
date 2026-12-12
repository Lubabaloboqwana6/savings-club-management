import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus, Users, Wallet, Landmark, UserX } from 'lucide-react'
import { PageHeader } from '../shared/PageHeader'
import {
  Card, CardHeader, Button, StatCard, Modal, Alert, FormField, TextInput, NumberInput,
  SelectInput, StatusPill, Money, Avatar, useToast,
} from '../../components/ui'
import { DataTable } from '../../components/ui/DataTable'
import { registerMember, getMembers } from '../../data'
import { useAuth } from '../../context/AuthContext'
import { formatCurrency, formatDate, formatMemberNumber } from '../../lib/format'

const DEPARTMENTS = [
  'Warehouse Operations',
  'Drivers & Fleet',
  'Administration',
  'Maintenance',
  'Dispatch',
]

const STATUS_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'active_member', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'suspended', label: 'Suspended' },
]

const STATUS_LABELS = {
  active_member: 'Active',
  inactive: 'Inactive',
  suspended: 'Suspended',
}

const EMPTY_FORM = {
  name: '',
  employeeId: '',
  email: '',
  phone: '',
  department: DEPARTMENTS[0],
  monthlyContribution: '',
  joinedAt: '',
}

export function MembersPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const toast = useToast()
  const [tick, setTick] = useState(0)
  const [registerOpen, setRegisterOpen] = useState(false)

  // re-read store after registration
  const members = useMemo(() => {
    void tick
    return getMembers()
  }, [tick])

  const activeCount = members.filter((m) => m.status === 'active_member').length
  const totalSavings = members.reduce((sum, m) => sum + m.savingsBalance, 0)
  const totalLoans = members.reduce((sum, m) => sum + m.activeLoanBalance, 0)
  const suspendedCount = members.filter((m) => m.status === 'suspended').length

  return (
    <div className="space-y-6">
      <PageHeader
        title="Members"
        description="Registered members of the savings club. Select a member to view their profile, savings and loan history."
        actions={
          <Button icon={UserPlus} onClick={() => setRegisterOpen(true)}>
            Register member
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Registered members" value={String(members.length)} icon={Users} />
        <StatCard label="Active" value={String(activeCount)} icon={Users} deltaTone="positive" delta={`${Math.round((activeCount / members.length) * 100)}% of register`} />
        <StatCard label="Total savings" value={formatCurrency(totalSavings)} icon={Wallet} />
        <StatCard label="Suspended" value={String(suspendedCount)} icon={UserX} deltaTone={suspendedCount > 0 ? 'warning' : 'neutral'} />
      </div>

      <Card>
        <CardHeader
          title="Member register"
          subtitle="Search by name, surname or employee number; filter by membership status"
        />
        <DataTable
          columns={[
            {
              key: 'name',
              header: 'Member',
              sortable: true,
              sortValue: (m) => m.name,
              render: (m) => (
                <div className="flex items-center gap-2.5">
                  <Avatar name={m.name} size="sm" />
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 truncate">{m.name}</p>
                    <p className="text-[11px] text-slate-500">{formatMemberNumber(m.memberNumber.slice(3))}</p>
                  </div>
                </div>
              ),
            },
            {
              key: 'employeeId',
              header: 'Employee no.',
              sortable: true,
              sortValue: (m) => m.employeeId,
              render: (m) => <span className="text-slate-600">{m.employeeId}</span>,
            },
            { key: 'department', header: 'Department' },
            {
              key: 'monthlyContribution',
              header: 'Monthly contribution',
              align: 'right',
              sortable: true,
              sortValue: (m) => m.monthlyContribution,
              render: (m) => <Money amount={m.monthlyContribution} />,
            },
            {
              key: 'savingsBalance',
              header: 'Savings balance',
              align: 'right',
              sortable: true,
              sortValue: (m) => m.savingsBalance,
              render: (m) => <Money amount={m.savingsBalance} bold />,
            },
            {
              key: 'activeLoanBalance',
              header: 'Loan balance',
              align: 'right',
              render: (m) =>
                m.activeLoanBalance > 0 ? (
                  <Money amount={m.activeLoanBalance} />
                ) : (
                  <span className="text-slate-400">—</span>
                ),
            },
            {
              key: 'status',
              header: 'Status',
              render: (m) => <StatusPill status={m.status} label={STATUS_LABELS[m.status]} />,
            },
            {
              key: 'joinedAt',
              header: 'Joined',
              sortable: true,
              sortValue: (m) => m.joinedAt,
              render: (m) => formatDate(m.joinedAt),
            },
          ]}
          rows={members}
          keyField="id"
          searchable
          searchPlaceholder="Search name, surname or employee number…"
          filters={[{ key: 'status', label: 'Status', options: STATUS_OPTIONS }]}
          onRowClick={(m) => navigate(`/admin/members/${m.id}`)}
          pageSize={12}
          footerNote="Select a member to open their profile. Registration and edits are recorded in the member's change history."
        />
      </Card>

      <RegisterMemberModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onRegistered={(member) => {
          setTick((t) => t + 1)
          toast.push(`${member.name} registered as ${member.memberNumber}.`)
          navigate(`/admin/members/${member.id}`)
        }}
        actor={user?.name || 'Club Administrator'}
        existingEmployeeIds={new Set(members.map((m) => m.employeeId))}
        nextMemberNumber={`SC-${String(members.length + 1).padStart(5, '0')}`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <MiniStat icon={Wallet} label="Loan exposure" value={formatCurrency(totalLoans)} icon2={Landmark} />
      </div>
    </div>
  )
}

function MiniStat({ icon: Icon, label, value }) {
  return (
    <Card className="p-4 flex items-center gap-3">
      <span className="p-2 rounded-md bg-navy-50 text-navy-700">
        <Icon className="w-4 h-4" aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-slate-900 tabular-nums">{value}</p>
      </div>
    </Card>
  )
}

export function RegisterMemberModal({ open, onClose, onRegistered, actor, existingEmployeeIds, nextMemberNumber }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setFieldErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Full name is required.'
    if (!form.employeeId.trim()) errors.employeeId = 'Employee number is required.'
    else if (existingEmployeeIds.has(form.employeeId.trim())) {
      errors.employeeId = 'This employee number is already registered.'
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Enter a valid email address.'
    }
    if (form.phone && !/^0\d{9}$/.test(form.phone.replace(/\s/g, ''))) {
      errors.phone = 'Enter a valid South African contact number (e.g. 0821234567).'
    }
    if (!(Number(form.monthlyContribution) > 0)) {
      errors.monthlyContribution = 'Monthly contribution must be greater than zero.'
    }
    return errors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitError('')
    const errors = validate()
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return
    try {
      const member = registerMember(
        {
          ...form,
          monthlyContribution: Number(form.monthlyContribution),
        },
        { actor },
      )
      setForm(EMPTY_FORM)
      onRegistered(member)
    } catch (err) {
      setSubmitError(err.message)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Register a new member"
      subtitle={`Next member number: ${nextMemberNumber} (generated automatically)`}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Register member</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {submitError && <Alert tone="danger">{submitError}</Alert>}
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Full name" htmlFor="reg-name" required error={fieldErrors.name}>
            <TextInput
              id="reg-name"
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              placeholder="e.g. Thandi Mokoena"
            />
          </FormField>
          <FormField
            label="Employee number"
            htmlFor="reg-employee"
            required
            error={fieldErrors.employeeId}
            hint="Must be unique across the club"
          >
            <TextInput
              id="reg-employee"
              value={form.employeeId}
              onChange={(e) => setField('employeeId', e.target.value)}
              placeholder="BL-12345"
            />
          </FormField>
          <FormField label="Email address" htmlFor="reg-email" error={fieldErrors.email}>
            <TextInput
              id="reg-email"
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder="name@bakwena.co.za"
            />
          </FormField>
          <FormField label="Contact number" htmlFor="reg-phone" error={fieldErrors.phone}>
            <TextInput
              id="reg-phone"
              value={form.phone}
              onChange={(e) => setField('phone', e.target.value)}
              placeholder="0821234567"
            />
          </FormField>
          <FormField label="Department" htmlFor="reg-dept">
            <SelectInput
              id="reg-dept"
              value={form.department}
              onChange={(e) => setField('department', e.target.value)}
              options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
            />
          </FormField>
          <FormField
            label="Monthly contribution (ZAR)"
            htmlFor="reg-contrib"
            required
            error={fieldErrors.monthlyContribution}
            hint="Deducted via payroll each month"
          >
            <NumberInput
              id="reg-contrib"
              value={form.monthlyContribution}
              onChange={(e) => setField('monthlyContribution', e.target.value)}
              placeholder="350.00"
              min="0"
              step="0.01"
            />
          </FormField>
          <FormField label="Membership start date" htmlFor="reg-joined" hint="Defaults to today">
            <TextInput
              id="reg-joined"
              type="date"
              value={form.joinedAt}
              onChange={(e) => setField('joinedAt', e.target.value)}
            />
          </FormField>
        </div>
        <Alert tone="info">
          New members start with a zero balance. Their first payroll deduction will create the
          opening entry in their savings history.
        </Alert>
      </form>
    </Modal>
  )
}
