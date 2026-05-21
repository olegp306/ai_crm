# AI CRM Implementation Progress

Last updated: 2026-05-21

Canonical workspace: `C:\repos\ai_crm`

## Workspace Rule

- [x] Canonical implementation folder is `C:\repos\ai_crm`.
- [x] Root agent instruction file exists: `AGENTS.md`.
- [x] Future implementation, tests, dev server work, and progress updates must happen from `C:\repos\ai_crm`.
- [x] Do not continue work from OneDrive or any other copy.

## Current Position

We are in the R4 L01 lead intake phase. Local development now has Docker Postgres on port `55432`, Prisma migration history, seeded demo data, and DB-backed runtime for assistant repository, lead execution, generated documents, and document templates. The monorepo, app shell, CRM helper packages, assistant orchestration, multi-user session resolution, platform feedback queue/export/bulk actions, assistant audit trail including executed actions, audit review filters/export/summary, feedback triage transitions and filters, Prisma assistant write-plan shape, Prisma repository adapter, assistant action execution path, durable Prisma lead creation adapter, durable generated document adapter with DOCX/PDF attachment history, template validation, template upload attachment metadata, Today due follow-up view, follow-up scheduling execution, project task update execution, and KP document generation execution are in place.

## Database Rule

- [x] Local Docker Postgres runs as `ai-crm-postgres` on host port `55432`.
- [x] Local `apps/web/.env.local` and `packages/db/.env` point to the Docker Postgres database.
- [x] Development and production runtime require `DATABASE_URL`; memory fallback is allowed only in tests.
- [x] Prisma migration `20260521124500_init` is present and marked applied locally.

## First Four Product Cards

- [x] Card 1: App foundation and workspace shell
  - Monorepo, Next app, shared packages, Tailwind/theme, app sidebar, base routes.
- [x] Card 2: CRM deterministic core
  - Leads, clients, project helpers, price table helpers, document placeholders, seed data.
- [x] Card 3: Assistant workflow foundation
  - Context capture, intent classification, submit flow, action preview, confirmation state, memory persistence.
  - Prisma write-plan shape, repository adapter, runtime DB selection, action confirmation execution, create-lead execution, schedule-follow-up execution, project-task update execution, and KP document generation execution are ready.
  - Workspace/user/role can now resolve from request-like values with demo fallback.
  - Generated KP documents can render a template preview and persist through a Prisma adapter when DB config is present.
  - Larger checkpoint validation passed.
- [x] Card 4: Platform operations
  - Feedback inbox reads assistant memory drafts.
  - Audit page reads assistant submission/action preview events.
  - Feedback items can move through triage states.
  - Runtime can switch platform ops to Prisma-backed storage when `DATABASE_URL` is configured.
  - Feedback can be filtered by status/type, and executed assistant actions are audited.
  - Feedback can be exported as CSV and bulk-triaged from the current filtered queue.
  - Audit events can be filtered, summarized, and exported as CSV.
  - Larger checkpoint validation passed.

Estimated coverage of first four cards: 100%.

## Completed Blocks

- [x] Repository and workspace skeleton
- [x] Next app shell with app/platform route groups
- [x] Shared UI/theme/i18n helpers
- [x] Prisma schema and seed-data shape
- [x] Auth permissions, route guards, invites, workspace access helpers
- [x] CRM dictionaries, IDs, lead/client/project/pricing helpers
- [x] Assistant intent classification, action preview, permission blocked responses
- [x] Assistant context capture, thread/message drafts, confirmation state
- [x] Assistant drawer submit flow with conversation history
- [x] Workspace session provider stub for future auth integration
- [x] Assistant persistence draft contract
- [x] Server-side in-memory assistant repository
- [x] Platform feedback inbox summary and UI
- [x] Assistant audit event drafts and platform audit UI
- [x] Platform feedback triage transitions
- [x] Prisma assistant write-plan shape
- [x] Prisma assistant repository wiring behind shared contract
- [x] Assistant action confirmation execution path
- [x] Lead creation action execution from assistant preview
- [x] Runtime switch from memory repository to Prisma repository when database config is available
- [x] Durable lead creation through Prisma when database config is available
- [x] Assistant execution audit event for confirmed/executed actions
- [x] DB-backed platform feedback filters and admin triage surface
- [x] Multi-user session integration for assistant persistence
- [x] Platform feedback CSV export
- [x] Platform feedback admin bulk actions
- [x] Schedule follow-up assistant action preview and execution
- [x] Project task update assistant action preview and execution
- [x] KP document generation assistant action preview and execution
- [x] Platform audit review filters, summary, and CSV export
- [x] Durable generated document rendering/storage adapter
- [x] Larger checkpoint full build
- [x] R3 Template Manager foundation
- [x] R3 Template upload and attachment storage
- [x] R3 Generated DOCX/PDF attachment history
- [x] R3 Documents checkpoint full build
- [x] R4 L01 Today follow-up view
- [x] Card 1 validation test cases
- [x] Loop 1 L01 Lead Intake validation test cases
- [x] Real local DB runtime setup and smoke verification

## Current Block

- [ ] Loop 2 L02 Bautraeger Cold Outreach validation test cases

Latest verification:

- Real local DB runtime:
  - `docker compose up -d postgres`: local Postgres started as `ai-crm-postgres`.
  - `pnpm db:generate`: Prisma Client generated.
  - Initial migration SQL applied to Docker Postgres and marked applied with Prisma.
  - `pnpm --filter @app/db exec prisma migrate status --schema prisma/schema.prisma`: database schema is up to date.
  - `pnpm db:seed`: seed completed.
  - Prisma real DB smoke created one lead, one generated KP document, and two attachment records in Postgres.
  - DB-backed HTTP smoke returned 200 for `/leads`, `/leads/intake-preview`, `/documents`, `/today`, `/settings/templates`, `/platform/feedback`, `/platform/audit`.
  - `pnpm --filter @app/db test`: 7 files, 19 tests passed.
  - `pnpm --filter @app/web test`: 11 files, 27 tests passed.
  - `pnpm --filter @app/db typecheck`: passed.
  - `pnpm --filter @app/web typecheck`: passed.

- Loop 1 L01 Lead Intake validation:
  - `pnpm --filter @app/core test`: 12 files, 28 tests passed.
  - `pnpm --filter @app/assistant test`: 17 files, 54 tests passed.
  - `pnpm --filter @app/web test`: 10 files, 20 tests passed.
  - `pnpm --filter @app/core typecheck`: passed.
  - `pnpm --filter @app/assistant typecheck`: passed.
  - `pnpm --filter @app/web typecheck`: passed.
  - HTTP smoke: `/leads`, `/leads/intake-preview`, `/documents`, `/today` returned 200.
  - Coverage estimate: 100% of the current deterministic L01 acceptance path is covered; remaining gap is a full browser-click E2E with real upload/DB.

- Card 1 validation:
  - `pnpm --filter @app/web test`: 9 files, 19 tests passed.
  - `pnpm --filter @app/ui test`: 2 files, 5 tests passed.
  - `pnpm --filter @app/web typecheck`: passed.
  - `pnpm --filter @app/ui typecheck`: passed.
  - HTTP smoke: `/`, `/today`, `/clients`, `/leads`, `/projects`, `/settings`, `/assistant/preview` returned 200.

Previous R4 verification:

- `pnpm --filter @app/core test`: 12 files, 28 tests passed.
- `pnpm --filter @app/web test`: 7 files, 17 tests passed.
- `pnpm --filter @app/core typecheck`: passed.
- `pnpm --filter @app/web typecheck`: passed.
- HTTP smoke:
  - `/today`: 200 `text/html; charset=utf-8`
  - `/leads/intake-preview`: 200 `text/html; charset=utf-8`

Previous R4/R3 checkpoint verification:

- `pnpm build`: passed.
- Post-build dev server smoke:
  - `/documents`: 200 `text/html; charset=utf-8`
  - `/settings/templates`: 200 `text/html; charset=utf-8`
  - `/leads/intake-preview`: 200 `text/html; charset=utf-8`

Previous R3 verification:

- `pnpm --filter @app/core test`: 11 files, 27 tests passed.
- `pnpm --filter @app/assistant test`: 17 files, 54 tests passed.
- `pnpm --filter @app/db test`: 6 files, 17 tests passed.
- `pnpm --filter @app/web test`: 6 files, 16 tests passed.
- `pnpm --filter @app/core typecheck`: passed.
- `pnpm --filter @app/assistant typecheck`: passed.
- `pnpm --filter @app/db typecheck`: passed.
- `pnpm --filter @app/web typecheck`: passed.
- HTTP smoke:
  - `/documents`: 200 `text/html; charset=utf-8`
  - `/settings/templates`: 200 `text/html; charset=utf-8`

Previous R3 verification:

- `pnpm --filter @app/core test`: 10 files, 25 tests passed.
- `pnpm --filter @app/db test`: 6 files, 17 tests passed.
- `pnpm --filter @app/web test`: 6 files, 15 tests passed.
- `pnpm --filter @app/core typecheck`: passed.
- `pnpm --filter @app/db typecheck`: passed.
- `pnpm --filter @app/web typecheck`: passed.
- HTTP smoke:
  - `/settings/templates`: 200 `text/html; charset=utf-8`
  - `/documents`: 200 `text/html; charset=utf-8`

Previous R3 verification:

- `pnpm --filter @app/documents test`: 3 files, 5 tests passed.
- `pnpm --filter @app/db test`: 6 files, 16 tests passed.
- `pnpm --filter @app/web test`: 6 files, 14 tests passed.
- `pnpm --filter @app/documents typecheck`: passed.
- `pnpm --filter @app/db typecheck`: passed.
- `pnpm --filter @app/web typecheck`: passed.
- HTTP smoke:
  - `/settings`: 200 `text/html; charset=utf-8`
  - `/settings/templates`: 200 `text/html; charset=utf-8`
  - `/documents`: 200 `text/html; charset=utf-8`

Previous checkpoint verification:

- `pnpm build`: passed after stopping the local `next dev` process that was locking `apps/web/.next/trace`; dev server was restarted afterward.
- `pnpm test:assistant`: 17 files, 54 tests passed.
- `pnpm --filter @app/web test`: 5 files, 12 tests passed.
- `pnpm --filter @app/db test`: 5 files, 14 tests passed.
- `pnpm --filter @app/documents test`: 2 files, 3 tests passed.
- `pnpm --filter @app/assistant typecheck`: passed.
- `pnpm --filter @app/web typecheck`: passed.
- `pnpm --filter @app/db typecheck`: passed.
- `pnpm --filter @app/documents typecheck`: passed.
- HTTP smoke:
  - `/platform/feedback`: 200 `text/html; charset=utf-8`
  - `/platform/audit`: 200 `text/html; charset=utf-8`
  - `/platform/audit/export?action=assistant.action.executed`: 200 `text/csv; charset=utf-8`
  - `/leads`: 200 `text/html; charset=utf-8`
  - `/projects`: 200 `text/html; charset=utf-8`
  - `/documents`: 200 `text/html; charset=utf-8`
- Post-build dev server smoke:
  - `/platform/feedback`: 200 `text/html; charset=utf-8`
  - `/documents`: 200 `text/html; charset=utf-8`

## Next Blocks

- [ ] Loop 2 L02 Bautraeger Cold Outreach validation test cases
- [ ] R4 L01 KP sent status action

## Verification Rhythm

During normal development, use fast checks:

- `pnpm test:assistant`
- `pnpm --filter @app/auth test`
- `pnpm typecheck:web`
- HTTP smoke for touched routes

Run full `pnpm build` only at larger checkpoints or before final handoff.
