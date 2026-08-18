# IMS Finance Application Design

**Date:** 2026-08-18  
**Status:** Approved for implementation planning

## 1. Purpose

Build the IMS Finance installment application described by `PRD.md`, `RULES.md`, `ARCHITECTURE.md`, `SCHEME.md`, and `DESIGN.md`. The application must support contract creation, exact financing calculations, installment schedule generation, full-payment recording, due reports, and overdue penalty reports.

The product is an Indonesian-language financial administration tool intended to demonstrate the assessment case while retaining a production-ready path to Supabase PostgreSQL. Because no Supabase project is available yet, development and demonstrations must work with resettable in-memory data.

## 2. Scope

The MVP includes:

- an Indonesian contract list and contract creation flow;
- authoritative server-side financing calculations;
- automatic monthly installment schedule generation;
- contract detail and derived installment status;
- one full payment per installment;
- scheduled-due and unpaid-overdue reports for an explicit as-of date;
- a seeded `AGR00001 / SUGUS` assessment scenario;
- interchangeable in-memory and Prisma persistence adapters;
- responsive, accessible loading, empty, error, and not-found states.

Authentication, authorization, partial payments, payment gateways, approval workflows, accounting ledgers, notifications, public APIs, and other PRD non-goals remain out of scope.

## 3. Architecture

The system is a Next.js App Router modular monolith. Next.js owns the UI, application layer, server-side mutations, and database access. No separate backend or internal HTTP API is introduced.

```text
Server Components / Server Actions
                |
                v
      Application Services
                |
                v
       Repository Interfaces
          +-----+-----+
          |           |
          v           v
     In-memory      Prisma
       demo       PostgreSQL
```

Server Components are the default for reading data. Server Actions handle internal mutations and call application services directly. Client Components are limited to browser interaction such as controlled form feedback, date controls, and the payment dialog.

Business logic never depends on React, request objects, browser APIs, Prisma, or a specific persistence adapter.

### 3.1 Module boundaries

- `features/installments/domain` owns pure financing, schedule, date, status, late-day, and penalty functions.
- `features/contracts` owns contract validation, use cases, service errors, and contract-facing types.
- `features/payments` owns full-payment validation and recording.
- `features/reports` owns due and overdue report use cases and response models.
- `repositories` defines focused persistence interfaces and chooses an adapter from configuration.
- `repositories/memory` supplies resettable demo persistence.
- `repositories/prisma` supplies Supabase PostgreSQL persistence through a shared Prisma client.
- `components/ui` contains reusable shadcn/ui primitives only.
- application-specific presentation components live in their feature component directories.

Repository interfaces are use-case oriented. The design does not introduce a generic CRUD repository because it would obscure financial query intent and provide little reuse.

### 3.2 Data-source selection

`DATA_SOURCE=memory|prisma` selects the persistence adapter. Development defaults to `memory`. Production requires `prisma`; a missing or invalid production configuration must fail explicitly rather than silently using volatile data.

The in-memory adapter is a server-process singleton. It seeds the assessment scenario on first use and resets whenever the development server process restarts. It implements the same repository contracts and atomic use-case semantics as Prisma, so the UI and services do not branch by data source.

## 4. Data model

The authoritative relationship is:

```text
Contract 1 --- N InstallmentSchedule 1 --- 0..1 Payment
```

`Contract` stores the input and the financial snapshot: contract number, client, OTR, DP percentage and amount, tenor, selected annual rate, principal, total interest, total financed, base installment, and first due date.

`InstallmentSchedule` stores its sequential number, date-only due date, and reconciled installment amount. The pair of contract and installment number is unique.

`Payment` stores one full payment for one installment. Its installment relation is unique. Installment status is derived from payment existence, due date, and an explicit as-of date; no permanent status column is added.

Prisma remains the production schema source of truth. Supabase is used only as hosted PostgreSQL. Database connection values are server-only environment variables and are documented through `.env.example` without committed credentials.

## 5. Financial rules

The domain uses integer Rupiah for authoritative calculations. PostgreSQL persists compatible values as `Decimal(18,2)`. Percentages and rates are represented with exact integer or rational units rather than binary floating point.

For a contract:

```text
dpAmount       = OTR * dpPercent / 100
principal      = OTR - dpAmount
annualRate     = tier selected from tenor
totalInterest  = principal * annualRate * tenorMonths / 12
totalFinanced  = principal + totalInterest
```

The annual interest tiers are 12% through 12 months, 14% from 13 through 24 months, and 16.5% above 24 months.

The displayed base installment is total financed divided by tenor and rounded to the nearest Rp1,000. Rounding is centralized in the domain. Schedule rows 1 through `tenor - 1` use that rounded base amount. The final row is the exact remainder, guaranteeing:

```text
SUM(schedule installment amounts) = total financed
```

For `AGR00001`, installments 1-17 are Rp12,907,000 and installment 18 is Rp12,901,000. This preserves both the expected assessment output and exact reconciliation.

The daily penalty is 0.1% of the unpaid installment amount per late day and is rounded to the nearest Rupiah. Partial payment is unsupported, so the unpaid amount is the full schedule amount.

## 6. Date rules

Due dates, payment dates, and report dates cross boundaries as ISO date-only strings (`YYYY-MM-DD`). Domain helpers perform calendar calculations without relying on browser or server local time.

Monthly schedule generation preserves the first due date's day when possible. If that day does not exist in a target month, the due date is clamped to the target month's final day. Late days equal the calendar-day difference between the as-of date and due date; the due date itself is day zero.

Contract detail derives operational status using the current application date. Historical reports always require an explicit `as_of_date`; they do not use an implicit database `CURRENT_DATE`.

## 7. Application flows

### 7.1 Create contract

1. The user submits contract number, client name, OTR, DP percentage, tenor, and first due date.
2. A Server Action validates the untrusted payload.
3. The contract service calculates the financial snapshot and complete schedule.
4. The selected repository atomically saves the contract and all schedules.
5. The action redirects to the new contract detail page.

Browser-supplied calculated values are ignored.

### 7.2 Record payment

1. An unpaid schedule opens a payment dialog with the exact amount prefilled.
2. The Server Action validates schedule ID, full amount, and date.
3. The payment service rejects missing, mismatched, or previously paid installments.
4. The selected repository stores one payment.
5. The affected contract and report routes are revalidated.

### 7.3 Reports

Report filters use URL search parameters so results are refreshable, shareable, and server-rendered.

The due report includes every scheduled installment with `dueDate <= asOfDate`, regardless of payment status. The overdue report includes only installments with `dueDate < asOfDate` and no payment, then derives late days and penalties in the domain layer.

## 8. User experience

The interface is in Bahasa Indonesia and uses a calm financial-operations visual direction: warm neutral surfaces, dark high-contrast text, restrained maroon accents from the existing project tokens, clear typography, and moderate information density. Decorative analytics are excluded; the hierarchy prioritizes financial values and actions.

Routes are:

- `/` redirects to `/contracts`;
- `/contracts` lists contracts and links to contract creation;
- `/contracts/new` creates a contract;
- `/contracts/[contractNo]` shows the financial snapshot, schedule, and payment actions;
- `/reports` shows scheduled-due and overdue-penalty views.

The interface includes:

- localized Indonesian labels, currency, dates, validation, and errors;
- an unobtrusive `Data Demo` indicator when the memory adapter is active;
- explicit pending states for mutations;
- meaningful loading, empty, error, and not-found states;
- complete horizontally scrollable tables on narrow screens;
- semantic labels and table headings;
- keyboard-accessible shadcn/ui interactions;
- textual status labels in addition to color.

The seeded demo contains `AGR00001 / SUGUS`, an 18-month schedule beginning 25 January 2024, and payments for installments January through May.

## 9. Validation and error handling

Zod validates all mutation payloads on the server. Client validation may improve feedback but cannot replace server validation.

Services expose stable domain error codes such as:

- `CONTRACT_ALREADY_EXISTS`;
- `INVALID_CONTRACT_INPUT`;
- `INVALID_TENOR`;
- `INSTALLMENT_NOT_FOUND`;
- `INSTALLMENT_ALREADY_PAID`;
- `PAYMENT_AMOUNT_INVALID`.

The presentation layer maps codes to actionable Indonesian messages. Raw Prisma errors, SQL information, stack traces, and environment values are never sent to the user.

Database uniqueness constraints backstop service checks for contract numbers and payments. Prisma contract and schedule creation uses a database transaction. The memory adapter stages and commits the corresponding aggregate as one operation.

## 10. Performance, caching, and exposure

Services select only fields and relations required by each screen. Report queries filter qualifying rows at the repository/database boundary; penalty calculations remain in the domain.

Financial pages must not use caching that can show stale data after mutations. Server Actions revalidate the smallest affected routes. No Client Component receives database credentials, infrastructure errors, or fields outside its display needs.

Route Handlers are not added because the MVP has no external API consumer. Server Components call services directly, avoiding an unnecessary internal network hop.

## 11. Testing and verification

Vitest covers pure domain and application service behavior.

Unit tests cover:

- tenor boundaries at 12, 13, 24, and 25 months;
- the SUGUS contract calculation;
- nearest-thousand base rounding and final-row reconciliation;
- an 18-row sequential schedule;
- month-end clamping and date-only arithmetic;
- paid, upcoming, due, and overdue status;
- late-day and penalty calculations.

Service tests use the in-memory repository and cover:

- atomic contract creation;
- duplicate contract rejection;
- full-payment enforcement and duplicate-payment rejection;
- due and overdue report filtering;
- resettable seed behavior.

Regression tests assert the assessment outputs as of 14 August 2024:

- seven scheduled-due installments totaling Rp90,349,000;
- installment 6 is 50 days late with a Rp645,350 penalty;
- installment 7 is 20 days late with a Rp258,140 penalty;
- total penalty is Rp903,490.

Prisma schema validation and TypeScript compilation verify the production adapter without requiring a live Supabase project. Final verification runs lint, typecheck, all tests, and a production build.

## 12. Delivery constraints

Implementation must follow the repository's Next.js 16 documentation in `node_modules/next/dist/docs/` before using framework APIs. Application code is TypeScript/TSX with Tailwind CSS and shadcn/ui. No unrelated refactor, public API, separate backend, or direct browser-to-database access is introduced.

The implementation is complete only when the demo flow runs without Supabase, the Prisma production path is configured and type-safe, all defined states are present, and assessment regression values are reproducible.
