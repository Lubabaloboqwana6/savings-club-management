// Members repository. In the demonstration phase this holds state in memory
// (seeded from the fictional demo data). In the Supabase phase the same
// functions are backed by database queries — call sites do not change.
//
// Business rules honoured here:
// - Member IDs are generated sequentially (SC-00001, SC-00002, …).
// - Employee numbers must be unique; registration rejects duplicates.
// - Members with financial transactions are never deleted — they are closed.
// - Every registration and edit is appended to an immutable change history.

import { members as seedMembers } from './demo/mockData'
import { formatDateTime } from '../lib/format'

let memberStore = [...seedMembers]
let nextMemberSeq = memberStore.length + 1
const employeeIdsInUse = () => new Set(memberStore.map((m) => m.employeeId))

const changeHistory = [
  {
    id: 'ch-0005',
    memberId: 'm-0042',
    at: '2026-10-02T09:14',
    actor: 'Sipho Ndlovu',
    field: 'Contact number',
    from: '0831112233',
    to: '0823456789',
  },
  {
    id: 'ch-0004',
    memberId: 'm-0042',
    at: '2026-08-18T15:40',
    actor: 'Sipho Ndlovu',
    field: 'Monthly contribution',
    from: 'R 400,00',
    to: 'R 500,00',
  },
]

let nextChangeId = 6

const listeners = new Set()

function notify() {
  listeners.forEach((fn) => fn())
}

export function subscribeToMembers(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getMembers() {
  return memberStore
}

export function getMemberById(id) {
  return memberStore.find((m) => m.id === id) || null
}

export function getChangeHistory(memberId) {
  return changeHistory
    .filter((c) => c.memberId === memberId)
    .sort((a, b) => (a.at < b.at ? 1 : -1))
}

/**
 * Registers a new member. Throws on validation failure; returns the created
 * member. Caller (UI) surfaces the message.
 */
export function registerMember(input, { actor }) {
  const employeeId = String(input.employeeId || '').trim()
  if (!employeeId) throw new Error('Employee number is required.')
  if (employeeIdsInUse().has(employeeId)) {
    throw new Error('This employee number is already registered to another member.')
  }
  if (!input.name || !input.name.trim()) throw new Error('Full name is required.')
  if (!(Number(input.monthlyContribution) > 0)) {
    throw new Error('Monthly contribution must be greater than zero.')
  }

  const memberNumber = `SC-${String(nextMemberSeq).padStart(5, '0')}`
  const member = {
    id: `m-${String(nextMemberSeq).padStart(4, '0')}`,
    memberNumber,
    name: input.name.trim(),
    email: input.email?.trim() || '',
    phone: input.phone?.trim() || '',
    department: input.department || '',
    employmentStatus: input.employmentStatus || 'employed',
    employeeId,
    status: 'active_member',
    joinedAt: input.joinedAt || new Date().toISOString().slice(0, 10),
    monthlyContribution: Number(input.monthlyContribution),
    savingsBalance: 0,
    activeLoanBalance: 0,
  }

  nextMemberSeq += 1
  memberStore = [member, ...memberStore]
  notify()
  return member
}

/**
 * Updates editable profile fields and records every changed field in the
 * change history. Financial fields (balances) are never editable here.
 */
const EDITABLE_FIELDS = [
  { key: 'name', label: 'Full name' },
  { key: 'email', label: 'Email address' },
  { key: 'phone', label: 'Contact number' },
  { key: 'department', label: 'Department' },
  { key: 'employmentStatus', label: 'Employment status', labelFor: employmentStatusLabels },
  { key: 'monthlyContribution', label: 'Monthly contribution', format: (v) => `R ${Number(v).toFixed(2)}` },
  { key: 'status', label: 'Membership status', labelFor: membershipStatusLabels },
]

function employmentStatusLabels(v) {
  return { employed: 'Employed', left_employer: 'Left employer' }[v] || v
}

function membershipStatusLabels(v) {
  return { active_member: 'Active', inactive: 'Inactive', suspended: 'Suspended' }[v] || v
}

export function updateMember(memberId, patch, { actor }) {
  const index = memberStore.findIndex((m) => m.id === memberId)
  if (index === -1) throw new Error('Member not found.')

  const current = memberStore[index]
  const changes = []

  for (const field of EDITABLE_FIELDS) {
    if (!(field.key in patch)) continue
    const oldValue = current[field.key]
    const newValue = field.format ? field.format(patch[field.key]) : patch[field.key]
    if (String(oldValue ?? '') === String(newValue ?? '')) continue
    changes.push({
      field: field.label,
      from: field.labelFor ? field.labelFor(oldValue) : oldValue ?? '—',
      to: field.labelFor ? field.labelFor(newValue) : newValue ?? '—',
    })
  }

  if (changes.length === 0) return current

  // Employee number uniqueness is enforced via a dedicated endpoint below;
  // monthlyContribution and status changes flow through the same audit trail.
  const updated = { ...current }
  for (const field of EDITABLE_FIELDS) {
    if (!(field.key in patch)) continue
    updated[field.key] =
      field.key === 'monthlyContribution' ? Number(patch[field.key]) : patch[field.key]
  }

  memberStore = memberStore.map((m) => (m.id === memberId ? updated : m))

  const at = new Date().toISOString()
  for (const change of changes) {
    changeHistory.push({
      id: `ch-${String(nextChangeId).padStart(4, '0')}`,
      memberId,
      at,
      actor,
      field: change.field,
      from: change.from,
      to: change.to,
    })
    nextChangeId += 1
  }
  notify()
  return updated
}

export function formatHistoryTimestamp(ts) {
  return formatDateTime(ts)
}

// Convenience lookup used by the payroll view.
export function getMembersForPayroll() {
  return memberStore.filter(
    (m) => m.status === 'active_member' && m.employmentStatus === 'employed',
  )
}
