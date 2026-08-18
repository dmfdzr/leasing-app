# IMS Finance Implementation Plan

**Design:** `docs/superpowers/specs/2026-08-18-ims-finance-application-design.md`  
**Target:** Next.js 16 modular monolith with resettable memory demo and Prisma/PostgreSQL production adapter

## Delivery strategy

Implement the application in vertical, testable increments. Financial rules and date behavior are completed before persistence and UI so every later layer depends on verified domain behavior. Each phase ends with focused verification and a professional Git commit.

The implementation must preserve unrelated working-tree changes. Before each framework-facing phase, consult the relevant local documentation in `node_modules/next/dist/docs/` and follow Next.js 16 conventions, including asynchronous `params` and `searchParams` page props.

## Phase 1 — Tooling and runtime configuration

### Files

- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `.env.example`
- Create: `vitest.config.ts`
- Create: `lib/env.ts`
- Create: `lib/result.ts`
- Modify: `README.md`

### Work

1. Add runtime dependencies for Prisma and Zod, and development dependencies for Vitest.
2. Add `test`, `test:watch`, and Prisma validation/generation scripts without changing the existing build, lint, or typecheck commands.
3. Configure Vitest for TypeScript path aliases and a Node test environment.
4. Define and validate server-only data-source configuration:
   - development defaults to `memory`;
   - production requires `prisma`;
   - Prisma mode requires `DATABASE_URL` and `DIRECT_URL`;
   - invalid values fail with a clear server-side configuration error.
5. Add a small typed result/action-state utility for expected form failures.
6. Document demo startup, reset semantics, Prisma environment variables, and verification commands.

### Verify

```powershell
npm run typecheck
npm run test
```

### Commit

```text
chore: configure validation testing and data sources
```

## Phase 2 — Exact financial and date domain

### Files

- Create: `features/installments/domain/types.ts`
- Create: `features/installments/domain/money.ts`
- Create: `features/installments/domain/date.ts`
- Create: `features/installments/domain/calculator.ts`
- Create: `features/installments/domain/schedule.ts`
- Create: `features/installments/domain/status.ts`
- Create: `features/installments/domain/penalty.ts`
- Create: `features/installments/domain/*.test.ts`
- Create: `lib/format.ts`

### Work

1. Write failing tests for interest tier boundaries: 12, 13, 24, and 25 months.
2. Implement exact integer-Rupiah contract calculations without authoritative floating-point arithmetic.
3. Write and satisfy the SUGUS snapshot test:
   - DP Rp48,000,000;
   - principal Rp192,000,000;
   - interest Rp40,320,000;
   - financed total Rp232,320,000;
   - displayed base installment Rp12,907,000.
4. Write failing schedule tests for 18 sequential rows, nearest-thousand rounding, and a reconciled Rp12,901,000 final installment.
5. Implement ISO date-only parsing, comparison, calendar-day difference, and monthly addition with end-of-month clamping.
6. Implement derived `PAID`, `UPCOMING`, `DUE`, and `OVERDUE` status.
7. Implement exact 0.1%-per-day penalty calculation and the 50/20-day assessment cases.
8. Add Indonesian currency and date presentation helpers that do not leak formatted strings into the domain.

### Verify

```powershell
npm run test -- features/installments
npm run typecheck
```

### Commit

```text
feat: implement exact installment domain calculations
```

## Phase 3 — Application contracts and memory repository

### Files

- Create: `features/contracts/types.ts`
- Create: `features/contracts/validation.ts`
- Create: `features/contracts/service.ts`
- Create: `features/payments/types.ts`
- Create: `features/payments/validation.ts`
- Create: `features/payments/service.ts`
- Create: `features/reports/types.ts`
- Create: `features/reports/validation.ts`
- Create: `features/reports/service.ts`
- Create: `repositories/types.ts`
- Create: `repositories/memory/store.ts`
- Create: `repositories/memory/seed.ts`
- Create: `repositories/memory/repository.ts`
- Create: `repositories/index.ts`
- Create: `features/**/*.test.ts`

### Work

1. Define focused repository operations for contract aggregates, payment mutations, and report qualification. Do not create a generic CRUD base repository.
2. Add Zod schemas for untrusted contract, payment, and report inputs.
3. Define stable application error codes and Indonesian-safe presentation mappings.
4. Build a process-singleton memory store that seeds SUGUS and payments 1-5 once per process.
5. Stage contract and complete schedule creation before committing them to the memory store, matching Prisma transaction semantics.
6. Implement contract list, detail, create, and duplicate rejection use cases.
7. Implement exact full-payment recording and reject duplicate or mismatched payments.
8. Implement due and overdue services with repository-side row filtering and domain-side derived calculations.
9. Add service regression tests for seven due rows totaling Rp90,349,000 and two overdue rows totaling Rp903,490.

### Verify

```powershell
npm run test -- features repositories
npm run typecheck
```

### Commit

```text
feat: add leasing services and in-memory demo data
```

## Phase 4 — Prisma production adapter

### Files

- Create: `prisma/schema.prisma`
- Create: `prisma/seed.ts`
- Create: `prisma/migrations/**/migration.sql`
- Create: `lib/prisma.ts`
- Create: `repositories/prisma/mappers.ts`
- Create: `repositories/prisma/repository.ts`
- Modify: `repositories/index.ts`
- Modify: `.env.example`
- Modify: `README.md`

### Work

1. Confirm the installed Prisma version's official configuration and seeding conventions before generating files.
2. Model `Contract`, `InstallmentSchedule`, and `Payment` with mapped PostgreSQL names, Decimal money columns, date-only columns, relations, uniqueness constraints, indexes, and cascade behavior from the approved scheme.
3. Add SQL check constraints for positive OTR, bounded DP, positive tenor, and positive monetary rows where Prisma schema syntax cannot express them.
4. Use one development-safe shared Prisma client.
5. Map Prisma Decimal/date records to domain integer/date-only types at the adapter boundary.
6. Implement atomic contract-plus-schedule creation with `prisma.$transaction`.
7. Implement minimal-select contract, payment, and report queries.
8. Provide an idempotent assessment seed matching memory mode.
9. Ensure importing application modules in memory mode does not eagerly require database credentials or connect to PostgreSQL.

### Verify

```powershell
npm run prisma:validate
npm run prisma:generate
npm run typecheck
npm run test
```

### Commit

```text
feat: add Prisma PostgreSQL persistence adapter
```

## Phase 5 — Application shell and reusable UI

### Files

- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `app/page.tsx`
- Create: `app/loading.tsx`
- Create: `app/error.tsx`
- Create: `app/not-found.tsx`
- Create: `components/app-shell.tsx`
- Create: `components/page-header.tsx`
- Create or generate: `components/ui/{badge,card,dialog,input,label,select,separator,skeleton,table,tabs}.tsx`

### Work

1. Apply Indonesian document metadata and language attributes.
2. Build the responsive top navigation for Kontrak and Laporan with a restrained `Data Demo` indicator when applicable.
3. Refine the existing Tailwind/shadcn tokens into the approved warm-neutral and maroon financial-tool direction while preserving light/dark accessibility.
4. Add reusable page-heading and content-shell patterns without creating application-specific behavior inside `components/ui`.
5. Redirect `/` to `/contracts` using the current Next.js navigation API.
6. Add global loading, recoverable error, and not-found presentations.

### Verify

```powershell
npm run lint
npm run typecheck
npm run build
```

### Commit

```text
feat: establish IMS Finance application shell
```

## Phase 6 — Contract list and creation

### Files

- Create: `app/contracts/page.tsx`
- Create: `app/contracts/loading.tsx`
- Create: `app/contracts/new/page.tsx`
- Create: `app/contracts/new/loading.tsx`
- Create: `features/contracts/actions.ts`
- Create: `components/contracts/contract-table.tsx`
- Create: `components/contracts/contract-empty-state.tsx`
- Create: `components/contracts/contract-form.tsx`
- Create: `components/contracts/contract-preview.tsx`
- Create: `components/submit-button.tsx`

### Work

1. Render the contract list as a Server Component with the minimum required fields and an actionable empty state.
2. Implement an Indonesian contract form with visible labels and mobile-first responsive layout.
3. Use a Server Action and `useActionState` only where client interactivity is needed; keep authoritative calculation and validation in the service.
4. Provide a clearly labeled, non-authoritative browser preview using the same shared pure domain functions where useful, never submitted calculated values.
5. Map field and form errors into accessible messages and disable the primary action while pending.
6. Redirect a successful create to the encoded contract detail route.

### Verify

```powershell
npm run test
npm run lint
npm run typecheck
npm run build
```

### Commit

```text
feat: add contract listing and creation flow
```

## Phase 7 — Contract detail and payment flow

### Files

- Create: `app/contracts/[contractNo]/page.tsx`
- Create: `app/contracts/[contractNo]/loading.tsx`
- Create: `components/contracts/contract-header.tsx`
- Create: `components/contracts/financial-summary.tsx`
- Create: `components/installments/installment-table.tsx`
- Create: `components/installments/installment-status-badge.tsx`
- Create: `components/installments/payment-dialog.tsx`
- Create: `features/payments/actions.ts`

### Work

1. Use the Next.js 16 Promise-based dynamic `params` contract and validate/decode the contract number.
2. Return the application not-found state for unknown contracts.
3. Render the stored financial snapshot and complete schedule server-side.
4. Derive schedule status at read time and communicate it through text plus accessible badge styling.
5. Implement the client payment dialog with read-only installment identity, exact prefilled amount, and payment date.
6. Validate and store the payment through a Server Action, then revalidate the detail and report routes.
7. Hide payment actions for paid schedules and display payment date when present.

### Verify

```powershell
npm run test
npm run lint
npm run typecheck
npm run build
```

### Commit

```text
feat: add contract schedule and payment workflow
```

## Phase 8 — Due and overdue reports

### Files

- Create: `app/reports/page.tsx`
- Create: `app/reports/loading.tsx`
- Create: `components/reports/report-filter.tsx`
- Create: `components/reports/due-report.tsx`
- Create: `components/reports/overdue-report.tsx`
- Create: `components/reports/report-empty-state.tsx`

### Work

1. Read Promise-based `searchParams` in the Server Component and validate contract/date filters.
2. Keep selected report view, contract, and as-of date in the URL.
3. Render due count, total scheduled amount, and qualifying schedule rows.
4. Render overdue rows with contract, client, installment, due date, late days, and penalty plus total penalty.
5. Seed defaults so the assessment outputs are immediately visible in demo mode without hardcoding report results.
6. Provide actionable invalid-filter and empty-result states.
7. Keep tables complete and horizontally scrollable on small screens.

### Verify

```powershell
npm run test
npm run lint
npm run typecheck
npm run build
```

### Commit

```text
feat: add due and overdue financial reports
```

## Phase 9 — Final hardening and handoff

### Files

- Modify as needed: focused files from previous phases
- Modify: `README.md`

### Work

1. Run the complete regression suite and resolve failures without suppressing TypeScript or ESLint diagnostics.
2. Verify no Server Component calls an internal API route and no Client Component imports Prisma, repositories, or secrets.
3. Verify money and date conversions exist only at defined boundaries.
4. Check keyboard operation, focus visibility, semantic labels, status text, responsive tables, and pending/error states.
5. Confirm memory data resets on restart and Prisma is loaded only when selected.
6. Document the Supabase provisioning and migration steps that remain for the user once a project exists.
7. Review the final diff for unrelated changes and security exposure.

### Verify

```powershell
npm run lint
npm run typecheck
npm run test
npm run prisma:validate
npm run build
```

### Commit

```text
chore: harden IMS Finance delivery and documentation
```

## Acceptance checklist

- Demo mode starts without Supabase and clearly indicates volatile data.
- Restarting the server restores the SUGUS seed.
- Contract creation generates exactly one schedule per tenor month.
- Financial snapshots use exact integer-Rupiah domain calculations.
- Schedule sums reconcile exactly to total financed.
- One full payment per installment is enforced server-side and by database constraints.
- Status is derived from payment and an explicit operational/report date.
- Due report includes paid and unpaid scheduled rows through the cutoff.
- Overdue report excludes paid installments and reproduces assessment penalties.
- Prisma production mode is type-safe and fails clearly when configuration is absent.
- All UI is Indonesian, responsive, accessible, and handles loading, empty, error, and not-found states.
- Lint, typecheck, unit/service tests, Prisma validation, and production build pass.
