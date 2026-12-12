# Project memory

## Product intent & audience

- Workplace savings club management system (stokvel-style) for a South African club: 100+ members, 2–3 club administrators, 1 system administrator.
- Roles: system admin (overview, users & permissions, config); club admin (dashboard, members & payroll, loans & financial records); member (dashboard, savings & loans, profile & notifications). Members read-only on their own data; admins process all transactions.
- Core domains: fixed monthly savings, payroll deductions, interest-bearing loans with admin approve/reject workflow, monthly repayments, full audit trail.

## Brand personality & voice

- Professional financial SaaS tone: trustworthy, precise, audit-conscious; neutral, non-casual copy in financial workflows. Reversal/confirmation dialogs use audit-conscious language.

## Visual design & UX direction

- Look: modern financial SaaS dashboard; white/light-grey backgrounds, deep navy primary, subtle green accents for positive financial indicators; soft shadows, rounded corners; Inter with tabular figures for money.
- ZAR amounts ("R 12 345,67") and DD/MM/YYYY dates via central formatting module (`lib/format.js`).
- Desktop shell: collapsible left sidebar (slide-over + backdrop on mobile), sticky top bar with breadcrumbs, notification bell with unread count, user menu; page title/breadcrumb pattern.
- Built reusable components: StatCard, professional data tables (search, filter, sort, pagination, mobile-friendly), status badges tied to loan workflow states, forms/inputs, confirmation & form dialogs, alerts, search bars, notification panel, empty states, loading skeletons, avatars; simple SVG charts (line/area, bar list, donut) — no paid services.
- Sign-in screen with demo role picker (three roles); real email auth deferred to Supabase phase. Routes role-gated so each role only reaches its own screens.
- A Design System showcase page (`/design`, admins in demo) documents all components with realistic fictional data (fictional SA names, ZAR amounts, ledger-style history in `data/demo/`).
- Consistency rule: all future screens must build on these components; placeholders marked "planned for next phase" — no business logic invented yet.

## Decisions, constraints & rationale

- Stack: Vite + React (JavaScript/JSX), Tailwind CSS, Lucide icons. Design system phase complete; builds successfully (not visually verified — check narrow-screen tables/dialogs in preview).
- Plan-first phasing: (1) foundation/design system ✅, (2) member experience, (3) club admin (loan review, ledger with reversal/adjustment), (4) system admin config, (5) Supabase later.
- Balances derived from append-only ledger; corrections only via reversal/adjustment records — no silent edits/deletes, even in demo.
- Loan state machine: DRAFT → SUBMITTED → UNDER_REVIEW → APPROVED → DISBURSED → ACTIVE → SETTLED; REJECTED from SUBMITTED/UNDER_REVIEW; only club admins transition states.
- Interest methods, contribution amounts, eligibility are configuration, not hard-coded; never invent financial policies.
- Clean separation: pure domain logic in `domain/`, data behind repository modules in `data/` (demo-swappable for Supabase); folder structure `lib/`, `domain/`, `data/{demo}`, `context/`, `components/{layout,ui,charts}`, `features/{auth,systemAdmin,clubAdmin,member}`.
- Future Supabase: row-level security (members read own rows, never write financial tables), audit_log for privileged actions, cached balances backed by ledger. Auth wiring kept swappable; no credentials in code.
- Planned entities: profiles, members, club_config, savings_accounts, transactions, reversals, loan_products/terms, loan_applications, loans, loan_repayments, payroll_runs/items, audit_log, notifications.

## Open questions & assumptions

- Interest method (flat vs reducing vs both); rate per product or per application?
- Loan eligibility rules and who defines them?
- Single vs dual admin approval above a threshold?
- Repayments: fixed instalments vs flexible; missed/short payment handling?
- Payroll cycle: monthly only; bulk file vs individual deductions?
- Withdrawal rules: emergency withdrawals or locked savings until payout?
- Payout model: annual stokvel payout, continuous, or both?
- Reversal permissions: club admins only, or system admin for some types?
- Contributions: uniform or per-member amounts?
- Are administrators also contributing members?