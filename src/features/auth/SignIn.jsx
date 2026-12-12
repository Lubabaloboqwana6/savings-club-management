import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck, Users, UserRound, ArrowRight, Lock, AlertCircle } from 'lucide-react'
import { useAuth, resolveDemoRole } from '../../context/AuthContext'
import { Button } from '../../components/ui/Button'
import { Alert } from '../../components/ui/Alert'
import { FormField, TextInput } from '../../components/ui/Form'

const ROLE_HOMES = {
  system_admin: '/system',
  club_admin: '/admin',
  member: '/member',
}

const DEMO_ACCOUNTS = [
  {
    email: 'systemadmin@example.com',
    icon: ShieldCheck,
    title: 'System Administrator',
    description: 'Overview, users & permissions, system configuration',
    name: 'Nomsa Dlamini',
  },
  {
    email: 'clubadmin@example.com',
    icon: Users,
    title: 'Club Administrator',
    description: 'Members, payroll, loans & financial records',
    name: 'Sipho Ndlovu',
  },
  {
    email: 'member@example.com',
    icon: UserRound,
    title: 'Club Member',
    description: 'View your savings, loans, profile & notifications',
    name: 'Thandi Mokoena',
  },
]

export function SignIn() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const doSignIn = (candidateEmail) => {
    setError('')
    signIn(candidateEmail)
    const role = resolveDemoRole(candidateEmail)
    if (!role) {
      setError(
        'That address is not one of the three demo accounts. Use systemadmin@example.com, clubadmin@example.com or member@example.com.',
      )
      return
    }
    navigate(ROLE_HOMES[role])
  }

  const handleDemoClick = (accountEmail) => {
    setEmail(accountEmail)
    doSignIn(accountEmail)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    doSignIn(email)
  }

  const knownEmails = DEMO_ACCOUNTS.map((a) => a.email)

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Brand panel */}
      <div className="lg:w-[45%] bg-navy-900 text-white flex flex-col justify-between p-8 lg:p-14">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-md bg-green-500 text-navy-950 font-bold">
            SC
          </div>
          <div>
            <p className="font-semibold leading-tight">Savings Club</p>
            <p className="text-xs text-navy-300 leading-tight">Management System</p>
          </div>
        </div>

        <div className="my-10 lg:my-0 max-w-md">
          <h1 className="text-2xl lg:text-3xl font-semibold leading-tight text-white">
            Workplace savings, managed with care and accountability.
          </h1>
          <p className="mt-4 text-sm text-navy-200 leading-relaxed">
            A secure financial platform for your workplace savings club — contributions,
            payroll deductions and loans, with a complete audit trail of every transaction.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {[
              ['Members', '118'],
              ['Monthly savings', 'R 47 850'],
              ['Active loans', '23'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] uppercase tracking-wide text-navy-300">{label}</dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="text-[11px] text-navy-300">
          Demonstration environment — all figures are fictional.
        </p>
      </div>

      {/* Sign-in panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-slate-50">
        <div className="w-full max-w-md">
          <h2 className="text-xl font-semibold text-slate-900">Sign in</h2>
          <p className="mt-1 text-sm text-slate-500">
            Demonstration authentication — enter one of the three demo addresses below.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <FormField label="Demo email address" htmlFor="email">
              <TextInput
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="member@example.com"
                autoComplete="username"
              />
            </FormField>
            {error && <Alert tone="danger">{error}</Alert>}
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </form>

          <Alert tone="info" className="mt-5">
            This is labelled demo authentication for the prototype only. Real email and password
            sign-in arrives with the live database phase. No password is needed here.
          </Alert>

          <div className="mt-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Quick sign-in — demo accounts
            </p>
            {DEMO_ACCOUNTS.map(({ email: accountEmail, icon: Icon, title, description, name }) => (
              <button
                key={accountEmail}
                type="button"
                onClick={() => handleDemoClick(accountEmail)}
                className="w-full flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-card shadow-card
                  hover:border-navy-300 hover:shadow-raised transition-all text-left group focus-visible:shadow-focus"
              >
                <span className="p-2.5 rounded-md bg-navy-50 text-navy-700 shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900">{title}</span>
                  <span className="block text-xs text-slate-500 mt-0.5">{description}</span>
                  <span className="block text-[11px] text-slate-400 mt-0.5 truncate">{accountEmail}</span>
                  <span className="block text-[11px] text-slate-400">Demo user: {name}</span>
                </span>
                <ArrowRight
                  className="w-4 h-4 text-slate-300 group-hover:text-navy-600 group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <Lock className="w-3 h-3" aria-hidden="true" />
            Members can only ever view their own financial records.
          </p>
        </div>
      </div>
    </div>
  )
}
