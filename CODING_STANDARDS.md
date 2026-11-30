# Coding Standards: GRC Access Control Tool

**Version:** 0.17 (draft) · **Last updated:** 2026-11-24 · **Owners:** Connor, Daniel

These are the rules every line of code follows, whether a person or an AI writes it. They are not tasks to finish; they apply to every change. Where a rule can be checked by a tool, CI enforces it and a failing check blocks the merge. Where it can't, it is checked in code review and by the pre-commit critic step.

Each rule carries the checklist ID it comes from (e.g. `[CQ-006]`) so it traces back to the Pre-Build Checklist. Many of these items now live only here: they were moved out of the checklist because they are ongoing rules, not decisions or one-time tasks. The checklist's "Moved to Standards" list maps each retired ID to its section in this file. **TBD** marks a rule that depends on an open decision; update it when the decision is made and recorded in an ADR.

**Rule words:** **MUST** = required, CI or review blocks the change. **SHOULD** = expected; deviations need a one-line reason in the PR. **MAY** = optional.

---

## 0. Decided stack (as of this version)

| Layer | Choice | Status |
|---|---|---|
| Back end | Python + Django + Django Ninja `[API-001]` | Decided |
| API style | REST + JSON `[API-002]` | Decided (confirm in ADR) |
| Database | PostgreSQL `[DB-001]` | Leaning, confirm in ADR. Must support Row-Level Security `[DB-003]` |
| Front end | React + TypeScript SPA, side panel drives main area `[FE-001]` | Decided |
| Server data | TanStack Query `[FE-002]` | Leaning |
| Client state | Zustand vs. Redux Toolkit `[FE-003]` | TBD |
| Router | React Router vs. TanStack Router `[FE-004]` | TBD |
| Styling and components | Tailwind CSS + shadcn/ui `[FE-018]` | Leaning |
| Browser tests | Playwright `[TST-004]` | Decided |
| Tenant isolation model | `[DB-003]` | Row-Level Security required as a second layer (2026-11-10); model TBD (system design day) |
| Report matching engine | Postgres SQL vs. Polars/DuckDB `[RPT-009]` | TBD |

---

## 1. Architecture rules

1. **MUST** keep layers separate: UI, API, business logic (services), data access, auth and external integrations live in different modules. Business logic never imports from the UI layer, and the UI never talks to the database. `[ARC-005]`
2. **MUST** keep module boundaries enforced by tooling: import-linter (Python) and dependency-cruiser (TypeScript) contracts run in CI. A new cross-module import that breaks a contract fails the build. `[ARC-015]`
3. **MUST** put every third-party API (ERP connectors like NetSuite and Workday, auth provider, email, AI) behind an internal interface. Business logic calls our interface, never the vendor SDK directly. `[ARC-009]`
4. **MUST** fail secure. If an authentication, authorization or tenant check errors or is unsure, deny. Never default to allow. `[ARC-013]`
5. **SHOULD** keep components decoupled and orthogonal: a change in one module should not require edits in unrelated modules. If it does, flag it in the PR as a design smell. `[ARC-006] [ARC-007]`
6. **SHOULD** follow the Law of Demeter: talk to direct collaborators only (no `a.b.c.d()` chains reaching into other modules' internals). `[ARC-008]`
7. **SHOULD** prefer composition, interfaces and mixins over inheritance. Python: `Protocol` or ABCs. TypeScript: `interface` types. Inheritance deeper than one level needs a reason. `[ARC-010]`
8. **SHOULD** use classes for models and services and pure functions for calculations and transformations (report and matching logic especially), pending the ADR. `[ARC-011]`
9. **SHOULD** separate read paths from write paths for reports (dedicated query/read models), per the CQRS ADR. `[ARC-012]`
10. **MUST** read all configuration from one typed settings module that defaults to the most secure option. No `os.environ` reads scattered through the code. `[ARC-017]`
11. **MUST** write an ADR in `docs/adr/` for every medium or large design decision, before or alongside the code. `[ARC-016]`
12. **MUST** weigh the options before implementing any algorithm-heavy logic (rule matching, SoD detection, large sorts, grouping or deduplication): compare time and memory complexity, benchmark on realistic data volumes, and record the choice in an ADR. Speed is the deciding factor unless correctness or security says otherwise. `[RPT-002]`

## 2. Python and Django

1. **MUST** type-annotate every function, parameter, return value and class attribute. `mypy --strict` (with the Django plugin) passes in CI. `[CQ-006]`
2. **MUST** pass Ruff lint and Ruff format with zero warnings. `[CQ-007]`
3. **MUST** use Pydantic schemas (Django Ninja) for every request and response body. No unvalidated dicts cross the API boundary. `[API-012]`
4. **MUST** use the ORM or parameterized queries. Never build SQL with f-strings, `%` or `+`. Raw SQL lives in a dedicated module with parameters only. ORM injection counts too: user input never chooses field names, lookups or ordering (e.g., `order_by(user_input)`, `filter(**request_params)`, `extra()`, `RawSQL`); those come only from an allowlist. `[SEC-003]` (ASVS V1.2.4)
5. **MUST NOT** shell out (`subprocess`, `os.system`) with any user-derived input. Avoid shelling out entirely unless an ADR approves it. `[SEC-004]`
6. **MUST** scope every query by tenant, in two layers. `[DB-003]` (ASVS V8.4.1)
   - **App layer:** tenant filtering happens in one shared layer (custom manager or middleware), not by remembering to add `.filter(tenant=...)` in each view. Exact mechanism: **TBD** in the tenancy ADR.
   - **Database layer:** Row-Level Security is enabled with `FORCE ROW LEVEL SECURITY` on every tenant-owned table, so a missed filter in the app still can't return another tenant's rows.
   - The app connects as a database role that does not own the tables and has no `BYPASSRLS`; migrations run as a separate role.
   - The tenant is set per transaction (`SET LOCAL`, so it can't leak between pooled connections), taken from the authenticated session (4.9).
   - Fail secure: a query with no tenant set returns zero rows, never all rows.
   - `tenant_id` leads the index on every tenant-owned table, so RLS doesn't slow report queries.
7. **SHOULD** import specific names (`from x import y`) rather than whole modules, unless a module alias reads clearer. `[CQ-005]`
8. **SHOULD** keep Django views thin: parse input, call a service, return a schema. Business logic lives in services.
9. **MUST** give Django template files unique names, if any server-rendered templates are used (e.g., owner portal). `[API-015]`
10. **MUST** protect against mass assignment: each request schema accepts only the fields that caller may set. Fields like `tenant_id`, `role_id`, `user_id`, `is_admin` and access levels are never accepted from a client unless the endpoint exists to change them and the caller is authorized to. (ASVS V15.3.3)

## 3. TypeScript and React

1. **MUST** compile under TypeScript `strict: true`. No `any` without a `// reason:` comment; prefer `unknown` plus a type guard. `[CQ-006]`
2. **MUST** pass ESLint (including `eslint-plugin-react-hooks`) and Prettier with zero warnings. `[CQ-007]`
3. **MUST** keep components modular and single-purpose. A component that fetches data, holds complex state and renders a large layout gets split. `[FE-009]`
4. **MUST** fetch all server data through TanStack Query hooks, never `fetch` inside a component. `[FE-002]`
5. **MUST** prefix every hook with `use`, one hook per file in `src/hooks/`. `[FE-012] [FE-013]`
6. **MUST NOT** use `dangerouslySetInnerHTML`. If ever unavoidable, sanitize and get an ADR. `[SEC-005]`
7. **MUST** show a loading state for every async call and an error state for every failure. `[FE-015]`
   - Use one shared, accessible loading component (`role="status"` with a text label for screen readers), never one-off spinners.
   - Short waits get a spinner; tables and reports get skeleton rows in the shape of the content.
   - Show the indicator only after about 300 ms, so fast calls don't flicker.
   - Long work (report runs, uploads, ingestion) shows real progress or the current step, keeps the rest of the screen usable where possible, and tells the user when it finishes. Never a spinner with no end in sight.
   - Disable the submit button while a form is sending, so a double click can't submit twice.
8. **MUST** use access-related data with a short cache time and invalidate it when an admin changes roles or permissions. `[FE-006]`
9. **SHOULD** avoid prop drilling deeper than two levels; use query hooks or the state store instead. `[FE-005]`
10. **SHOULD** use optional chaining only for genuinely optional fields. A missing required field throws and shows an error state; it never renders blank silently. `[FE-008]`
11. **SHOULD** request IDs or slim payloads and fetch detail on demand, rather than whole records. `[FE-007] [API-006]`
12. **SHOULD** run report drill-downs against the already-returned report data, not new backend calls. `[RPT-003]`
13. **MUST** meet WCAG 2.2 AA: labelled inputs, keyboard navigation, sufficient contrast. Lint with `eslint-plugin-jsx-a11y`. `[FE-016]`
    - **Alt text (WCAG 1.1.1):** every meaningful image has alt text that says what it shows or does; decorative images get `alt=""` so screen readers skip them; icon-only buttons and links get an `aria-label`; every chart or graph in a report has a text or table alternative with the same data. Applies to the app and the marketing site.
    - **Icons, not emoji:** plain UI icons come from one icon set (Lucide, pending FE-018). The marketing site may also use one small custom icon set for key moments, drawn on the same grid and stroke weight as Lucide so the two read as one family, self-hosted, with the same alt text and `aria-label` rules. Never use emoji as icons or in UI copy, emails or the marketing site: they render differently on every operating system and screen readers read out their names.
14. **SHOULD** use memoization where it measurably helps UX: `useMemo` for expensive in-component calculations (e.g., re-sorting or grouping a large report), `useCallback` and `React.memo` to stop large tables and lists re-rendering. Profile first; don't memoize cheap work. It does not cache network calls; TanStack Query does that. On the back end, cache computed results (e.g., finished report runs) rather than recomputing them. `[RPT-004] [FE-006]`
15. **MUST** give every page and route a unique, descriptive title in the form `Page | Section | Product`, set on every route change (WCAG 2.4.2). In the SPA, move focus or announce the new title on navigation so screen reader users know the page changed. Titles never contain sensitive data (user, role or tenant names), since browser tabs, history and screen shares show them. Applies to the app and the marketing site. `[FE-016] [WEB-012]`
16. **MUST** give every public page (marketing site, login, legal pages) a unique meta description of about 150 to 160 characters and Open Graph tags. App pages behind login are not indexed: they send `noindex` (meta tag or `X-Robots-Tag` header) and carry no descriptions or previews of tenant data. `[WEB-012] [WEB-013]`
17. **MUST** make form errors clear and fixable (WCAG 3.3.1, 3.3.3): `[FE-016]`
    - Show each error inline next to its field, saying what's wrong and how to fix it ("Enter a work email, like name@company.com"), not just "Invalid".
    - On submit with errors, show a summary at the top that links to each field, and move focus to it.
    - Mark required fields before the user starts, never only after a failed submit.
    - Never clear what the user typed.
    - Don't rely on color alone: use text and an icon too; set `aria-invalid` and link the message with `aria-describedby`.
    - Map server-side validation errors (Pydantic) back to the right field; front-end checks are for UX only (5.1).
    - Exception: login, signup and password reset errors stay generic ("Email or password is incorrect") so they don't reveal which accounts exist.
18. **MUST** keep motion and animation accessible (WCAG 2.2.2, 2.3.1): `[FE-016] [FE-018]`
    - Respect the user's "reduce motion" setting (`prefers-reduced-motion`): turn off or simplify non-essential animation, and never make content depend on an animation finishing.
    - Anything that moves, scrolls or auto-plays for more than 5 seconds has a visible way to pause or stop it.
    - Nothing flashes more than 3 times per second.
    - No scroll-triggered fade-ins or slide-ins on content: text and data are visible on load.
    - Keep motion subtle and purposeful in the app; decorative effects (e.g., React Bits backgrounds) belong on the marketing site only, never in report or review screens.

### Front-end folder layout (starting point)

```
src/
  api/          one client per backend area; services are instances of a shared HTTP client  [FE-014]
  entities/     one file per entity type                                                       [FE-011]
  hooks/        one file per hook, all named use*                                              [FE-012]
  features/     one folder per feature (e.g. sa-rules, sod-reports), holding its components
  components/   shared, generic UI components only
  routes.tsx    every route listed in one place; page details in their own modules             [FE-010]
```

## 4. API rules

1. **MUST** authenticate and authorize every request to every endpoint, and every object it touches: who you are, which tenant, which role and access level. Checking the endpoint is not enough; changing an ID in a request must never return another user's or tenant's record. Deny by default. Login alone never grants access to data. `[API-003]`
2. **MUST** expose only the HTTP methods an endpoint needs. Read-only resources accept GET only. `[API-004]`
3. **MUST** define request parameters and response fields explicitly in schemas; return only what the caller needs. `[API-005] [API-006]`
4. **MUST** rate limit every user-callable endpoint. Authentication endpoints (login, signup, password reset, MFA) get stricter per-account and per-IP limits that slow attackers down rather than locking real users out. `[API-007] [AUTH-010]` (ASVS V2.4.1, V6.3.1)
5. **MUST** set a timeout on every outbound or async call, and cap retries with exponential backoff. Never retry a 401 or 403. `[API-008] [API-009]`
6. **MUST** handle errors centrally (Ninja exception handlers on the back end, error boundaries on the front end). No ad-hoc try/except in views just to format errors. `[API-010]`
7. **MUST** return generic error messages with a reference ID. Full details (stack traces, SQL, internal IDs) go to server logs only. `[API-011]`
8. **MUST** keep the OpenAPI docs accurate: every endpoint has a summary, schemas and documented error responses. `[API-013]`
9. **MUST** take tenant and user identity from the authenticated session, never from a URL, query parameter or request body. Any object ID a client sends (role, user, rule, report, file) is looked up within the caller's tenant and checked against the caller's permissions before use. Hard-to-guess IDs (UUIDs) are extra defense, never a replacement for the check. (ASVS V8.2.2, V8.2.3)

## 5. Security rules

These sit on top of OWASP ASVS Level 2, which is the master reference. `[SEC-001]`

1. **MUST** validate all input on the back end, even when the front end already validated it. Use enumerated/predefined values wherever possible. `[SEC-002]`
2. **MUST** encode output for its context. React's default escaping plus a strict Content Security Policy. `[SEC-005]`
3. **MUST** keep secrets out of git: `.env` files are gitignored, production secrets come from the secrets manager, and secret scanning runs in CI and pre-commit. `[SEC-009]`
4. **MUST** mask sensitive fields for roles that don't need them in full, and never use real customer data in dev or test. `[SEC-007]`
5. **MUST** treat every uploaded ERP extract as untrusted: size limits, type checks, schema validation before processing. Decide file type from the file's own content (its signature, then a strict parse), never from the extension or the Content-Type header, since the client controls both. CSV has no signature, so it is validated by strict parsing (encoding, delimiter, expected columns). XLSX is checked as a zip, with uncompressed size limits, then parsed. `[DB-011]` (ASVS V5.1.1, V5.2.1, V5.2.2)
6. **MUST** set session cookies `Secure`, `HttpOnly` and `SameSite`. CSRF approach: **TBD** after the auth provider decision. `[AUTH-009] [SEC-006]`
7. **MUST NOT** log secrets, passwords, tokens or full sensitive records.
8. **MUST** validate any free-text format not already handled by a schema type, enum or third-party provider (such as the auth provider) with an anchored allowlist regular expression (`^...$`), defined once in a shared validators module. The whole value must match: in Python use `fullmatch` (or end the pattern with `\Z`), never `match` or `search` with `$`, since `$` also matches just before a trailing newline. Use `[0-9]`, not `\d`, which also matches non-ASCII digits. Each pattern has unit tests for valid and invalid input, and avoids catastrophic backtracking (no nested quantifiers like `(a+)+`), which can be used to hang the server. Prefer built-in types (email, UUID, dates) and Pydantic field constraints over custom regex. `[SEC-002]`
9. **MUST NOT** reveal the technology stack: no database errors, versions or stack traces in responses; strip `Server` and `X-Powered-By` headers; debug mode off outside local dev; the database is never reachable from the public network. `[INF-006]` (ASVS V13.4.2, V13.4.6, V16.5.1)
10. **MUST** set a maximum everywhere data comes in: request body size, string lengths, list lengths, page sizes, upload size, rows per file and numeric ranges. Schema limits match the database column definitions (6.8). (ASVS V2.2.1, V4.2.1)

11. **MUST NOT** make any storage bucket or file public. Block public access at the account level; serve files only through short-lived signed URLs issued after an authorization and tenant check (4.1, 4.9). `[INF-009]`

12. **MUST** handle Unicode text safely. No blanket emoji ban: structured fields (names, IDs, codes, emails) already reject emoji through their allowlists (5.8), and free-text fields such as review comments accept normal Unicode. (ASVS V1.1.1)
    - Normalize text input to NFC once, before validation (so look-alike encodings of the same text compare equal).
    - Count length limits in characters, not bytes, and match the database column definitions (5.10, 6.8).
    - Reject invisible and direction-changing characters (zero-width characters, bidirectional overrides) in names and identifiers, since they can disguise a name or spoof audit evidence.
    - ERP extract ingestion handles any Unicode the source system contains without crashing, and flags rows with invisible or direction-changing characters for review.

13. **MUST** run nothing non-essential before the user opts in, on the site and in the app. `[PRV-019]`
    - Non-essential cookies, local storage, pixels, analytics, fingerprinting and third-party scripts or embeds load only after consent. Strictly necessary items (session, CSRF, load balancing, the consent record) are the only exceptions, and each is listed in the cookie notice (PRV-017).
    - Consent is checked in one shared module; nothing reads cookies or loads a third-party script on its own.
    - Honor the Global Privacy Control signal as an opt-out.
    - Prefer self-hosted assets (fonts, icons, scripts) over third-party CDNs, so a page load sends nothing to another domain.
    - A Playwright test loads every public page and the app login with no consent given and fails if any non-essential cookie or storage entry is set or any request goes to a domain not on the approved list. It runs in CI on every change to the site or app shell. `[TST-004]`

## 6. Database rules

1. **MUST** enforce integrity in the database: `NOT NULL`, `CHECK`, foreign keys and unique constraints. Front-end checks are for UX only. `[DB-010]`
2. **MUST** change the schema only through migrations committed with the code. Never edit production schema by hand.
3. **MUST** index every column used to filter or join in report queries, and check the query plan (`EXPLAIN ANALYZE`) for any new report query. `[RPT-001]`
4. **SHOULD** use stored procedures sparingly (audit triggers, heavy aggregations). Each one is documented with name, purpose and use cases. `[DB-007]`
5. **MUST** store every timestamp in UTC from the server clock. Convert to local time only for display. `[LOG-001]`
6. **MUST** collect only the PII the feature needs, and record any new PII field in the PII inventory. `[PRV-001]`
7. **MUST** keep the database ACID-compliant in practice: wrap every multi-step write (ERP ingestion, rule set updates, report runs, mitigation approvals) in a transaction (`transaction.atomic`) so it fully succeeds or fully rolls back, and use the isolation level chosen in the concurrency ADR. Postgres guarantees ACID per transaction; the app is responsible for drawing the transaction boundaries correctly. `[DB-008]`
8. **MUST** give every column an explicit, documented type: lengths for strings, precision and scale for numbers (never floats for money or counts that must be exact), `timestamptz` for times, enums or lookup tables for fixed value sets. Types match the schema chart. `[DB-002]`

## 7. Logging and audit trail

1. **MUST** log every configuration change and key event with who, what, when (UTC), tenant, before/after values and source IP. `[LOG-001]`
2. **MUST** treat audit log tables as append-only: the application's database user can insert but never update or delete them. `[LOG-002]`
3. **MUST** log a reference ID with every error so a user-reported ID maps to the full server-side detail. `[API-011]`

## 8. Code style and documentation

1. **MUST** use clear, full names. No unexplained abbreviations. `user_role_assignments`, not `ura`. `[CQ-004]`
2. **MUST** give every public function a docstring (Python) or TSDoc comment (TypeScript) stating purpose, preconditions and postconditions. `[CQ-002]`
3. **SHOULD** comment the *why*, not the *what*. Lean toward more comments on business rules (SoD logic, access level matching), since auditors and new contributors read them. `[CQ-001]`
4. **SHOULD** not repeat yourself: the second copy of a piece of logic is a signal; the third copy must be extracted. `[CQ-003]`
5. **MUST** keep a short Markdown doc per module in the repo describing what it does and its public interface. `[DOC-001]`
6. **SHOULD** diagram every workflow in Mermaid inside the repo docs. `[DOC-002]`
7. **MUST** name files and folders consistently. No spaces anywhere.
   - **Folders and docs:** lowercase, words joined by hyphens: `erp-extracts/`, `docs/adr/`, `threat-model.md`. The repo itself too (e.g., `grc-access-tool`), kept outside OneDrive so sync and git don't fight over the same files.
   - **Python:** modules and packages lowercase with underscores (`guard_commands.py`), because Python can't import a name with hyphens.
   - **TypeScript and React:** components in PascalCase (`UserRoleTable.tsx`), hooks in camelCase starting with `use` (`useReportRun.ts`), other modules in camelCase (`apiClient.ts`).
   - **Tests** mirror the file they test: `test_guard_commands.py`, `UserRoleTable.test.tsx`.
   - **ADRs:** a 4-digit number plus a short hyphenated title: `0001-use-django-ninja.md`.
   - **Exceptions:** files a tool expects by name keep that name (`README.md`, `CLAUDE.md`, `pyproject.toml`, `package.json`, `.claude/`, Django's own files), and root-level project docs stay uppercase with underscores (`CODING_STANDARDS.md`, `PROJECT_LOG.md`).

## 9. Testing

1. **MUST** write tests first or alongside the code (TDD): units, then modules, then integration. `[TST-001]`
2. **MUST** meet the CI coverage threshold (starting proposal: 80% overall, 95% for auth, permission, tenant isolation and SoD/matching logic). Exact numbers: **TBD** in the testing ADR. `[TST-002]`
3. **MUST** include property-based tests (Hypothesis, fast-check) for permission, access level matching and SoD logic. `[TST-003]`
4. **MUST** include a cross-tenant test for every data-returning endpoint: tenant A's credentials never see tenant B's data. Database tests also prove Row-Level Security on its own: with the app-layer filter bypassed, a query for tenant A returns none of tenant B's rows, and a query with no tenant set returns zero rows. `[DB-003]`
5. **SHOULD** cover each critical user flow with a Playwright test. `[TST-004]`
6. **MUST** include authorization tampering tests for every endpoint that takes an object ID or a write body: swap in another user's or tenant's IDs, and add fields the caller may not set (role, tenant, access level). Every attempt is denied. `[TST-005]`

## 10. Workflow for every change

Every change, by a person or AI, follows these steps. `[DEV-001]`

1. **Clarify:** ask at least 3 clarifying questions before writing code for anything non-trivial.
2. **Reuse:** check for an existing library or internal module that already does it.
3. **Test first:** write or update tests.
4. **Write the code** to these standards.
5. **Refactor** before committing. `[DEV-001]` (kickoff item)
6. **Security pass:** run through section 5 for anything touching input, auth, tenants or data.
7. **Bug pass:** think through edge cases and failure modes.
8. **Critic review:** security, operations and UX review before commit, done in a fresh context that never wrote the code. A reviewer subagent gets only the bare diff plus these standards (no author summary); PRs also get an automated review in a fresh headless session in CI, then human review. Exact setup: **TBD** in the review ADR. `[DEV-003] [DEV-018]`
9. **Commit** small and often, then merge through a pull request: review plus passing CI before merge. Releases follow semantic versioning. `[CHG-001]` See 10.1.

**Never** delete files in the dev environment without an explicit confirmation. `[DEV-004]`

### 10.1 Small, frequent commits

Goal: every change can be read and understood in one sitting, so review stays accurate and the code stays clean.

1. **MUST** keep each commit to one logical change (one function, one endpoint, one component, one migration) that builds and passes tests on its own.
2. **MUST** keep commits small. Starting thresholds, to adjust as we learn:
   - **Commit:** aim for 50 changed lines or fewer; ~100 is the normal ceiling. Going past 100 is fine when it's genuinely easier to write as one piece (e.g., a cohesive model plus its tests), but call it out in the commit body.
   - **Pull request:** aim for ~100 changed lines (typically 2 to 3 commits). Soft ceiling ~200: above that, the PR description says why. Hard ceiling ~400: split it unless we agreed up front it can't be split (rule 4). Based on Google's small-CL guidance and SmartBear review research (defect detection drops beyond 200 to 400 lines per review).
   - For a feature that needs several PRs, use **stacked PRs**: each small PR builds on the previous one and they merge in order.
   - Generated files, lockfiles, migrations and test fixtures don't count toward these, but are called out in the PR description.
3. **MUST** split work rather than write hundreds of lines in one go. AI writes code in reviewable chunks and pauses for review before the next chunk, instead of producing a whole feature at once.
4. **MUST** flag up front when a change genuinely needs to be large (e.g., a framework upgrade or a cross-cutting refactor): say why, propose how to break it into a sequence of commits, and get agreement before starting.
5. **MUST** write clear commit messages in Conventional Commits format:
   - Subject: `type(scope): summary`, imperative mood, 72 characters or fewer. Types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `perf`, `security`.
   - Body (for anything beyond a trivial change): what changed and **why**, plus any checklist or ASVS ID it relates to.
   - Example: `feat(rules): add SoD conflict check for role pairs` with a body explaining the matching approach and referencing `PRD-011`.
6. **SHOULD** keep refactors in their own commits, separate from behavior changes, so a reviewer can tell "moved code" from "changed logic."
7. **SHOULD** have CI warn when a pull request exceeds ~200 changed lines and flag it as blocking above ~400. Tool: **TBD** with the CI/CD decision. `[DEV-007]`
8. **MUST** merge with history preserved (rebase or merge commit, not squash), so each small commit stays readable in the history.
9. **SHOULD** keep CI fast enough that small PRs stay cheap; a slow pipeline is a reason to fix CI, not to batch changes. `[DEV-007]`

## 11. AI-assisted development

1. **MUST** have a human review, understand and test all AI-generated code before merge. The PR reviewer owns it. `[PRV-010]`
2. **MUST** keep human authorship evidence: ADRs, PR descriptions and review comments show the human design and decisions. `[PRV-010]`
3. **MUST** run open-source license scanning in CI so reproduced licensed code can't ship. `[PRV-011]`
4. **SHOULD** record AI tools and model versions used in the AI usage log. `[PRV-012]`
5. **MUST NOT** paste customer data, secrets or credentials into any AI tool.
6. **MUST** write every tool (function) we expose to Claude, in agents or in-app AI, as a full tool contract: `[SEC-010]`
   - **Name:** short, verb-first, unambiguous (`get_user_role_assignments`, not `lookup`).
   - **Schema:** JSON Schema for every parameter with type, required/optional, allowed values, formats and size limits.
   - **Description:** what it does, when to use it and why, written for the model.
   - **Edge cases and limits:** empty results, pagination, maximum rows, timeouts, error responses.
   - **Explicit boundaries:** which tenant and data it can touch (always the caller's tenant only) and that it is read-only unless stated.
   - **DO NOT USE clauses:** situations where the tool must not be called and what to do instead.
   - **Tool choice control:** how the calling agent may use it (Claude decides, one of a set, only this tool for a given task, or none), recorded in the agent and tool registry. `[DEV-020]`
7. **MUST** treat all outside context as untrusted data, never as instructions: user input, uploaded files, web pages, fetched documents, MCP and tool results, and dependency files. They can't override system instructions or widen a tool's permissions. `[SEC-010]`
8. **MUST** give AI tools least privilege: tenant-scoped, read-only by default, and any write action requires human confirmation. Validate model output before acting on it.
9. **SHOULD** use prompt caching in our own AI code (agents, in-app AI) for large prefixes reused across calls: system prompts, tool definitions, rule sets. `[DEV-016]`
10. **MUST** run each agent and subagent in its own context window, passing only the inputs its task needs. `[DEV-002] [DEV-018]`

## 12. Enforcement map

| Rule area | How it's enforced | Tool status |
|---|---|---|
| Python lint and format | Ruff in pre-commit and CI | Leaning `[CQ-007]` |
| Python types | mypy `--strict` + django-stubs in CI | Leaning `[CQ-006]` |
| TypeScript lint, format, types | ESLint, Prettier, `tsc --noEmit` in pre-commit and CI | Leaning `[CQ-006] [CQ-007]` |
| Module boundaries | import-linter, dependency-cruiser in CI | Leaning `[ARC-015]` |
| Tests and coverage | pytest, Vitest, Playwright; coverage gate in CI | Partly decided `[TST-002]` |
| Secrets | Secret scanning in pre-commit and CI | TBD tool `[SEC-009]` |
| Dependencies | Dependabot or Renovate; pip-audit and npm audit in CI | TBD tool `[CHG-003]` |
| Licenses | License scanning in CI | TBD tool `[PRV-011]` |
| Merge gate | Branch protection: PR, review and green CI required | TBD repo host `[DEV-008]` |
| Commit messages and PR size | Commit message lint (Conventional Commits) in pre-commit; PR size warning in CI | TBD tool `[DEV-007]` |
| Everything else | PR review checklist and the critic step | `[DEV-003]` |

---

## Changelog

- 0.17 (2026-11-24): 3.13 lets the marketing site add one small custom icon set beside Lucide, matched to Lucide's grid and stroke (Connor; website W-0009) `[WEB-003]`.
- 0.16 (2026-11-13): 5.8 requires a whole-value match (`fullmatch` or `\Z`, never `match` with `$`) and `[0-9]` instead of `\d` (found in the validation script's step 9 review, D-0210).
- 0.15 (2026-11-10): new 5.13 prior consent for tracking, with a Playwright no-tracking-before-consent test `[PRV-019]`.
- 0.14 (2026-11-10): 3.13 icons not emoji; 3.18 no scroll-triggered reveals; new 5.12 Unicode handling (NFC, character-based limits, no invisible or direction-changing characters).
- 0.13 (2026-11-10): new 3.18 motion and animation rule; section 0 adds styling and components (Tailwind + shadcn/ui, leaning) `[FE-018]`.
- 0.12 (2026-11-10): 4.4 adds stricter limits on authentication endpoints `[AUTH-010]`; new 5.11 private storage `[INF-009]`.
- 0.11 (2026-11-10): 2.6 requires Row-Level Security as a second tenant layer; 3.7 adds loading state rules; new 3.17 form error states; 9.4 adds RLS tests. Section 0 updated `[DB-003]`.
- 0.10 (2026-11-10): 3.13 adds alt text rules; new 3.15 page titles and 3.16 meta descriptions and noindex for app pages `[WEB-012] [WEB-013]`.
- 0.9 (2026-11-09): added 8.7 file and folder naming convention.
- 0.8 (2026-11-09): 2.4 adds ORM injection; new 2.10 mass assignment, 4.9 identity from session and object ID checks, 5.9 no stack disclosure, 5.10 input maximums, 9.6 authorization tampering tests; 5.5 validates uploads by content. ASVS IDs tagged.
- 0.7 (2026-11-09): 4.1 now requires authorization on every request and every object, deny by default; 11.6 adds a tool choice control field `[DEV-020]`.
- 0.6 (2026-11-09): 10 step 8 now requires isolated-context review `[DEV-018]`; 11.7 widened to all outside context; added 11.9 prompt caching and 11.10 separate agent context windows.
- 0.5 (2026-11-09): added 11.6 tool contracts, 11.7 untrusted input never overrides instructions, 11.8 least-privilege AI tools.
- 0.4 (2026-11-09): added 1.12 algorithm trade-offs, expanded 3.14 memoization, 5.8 regex input validation, 6.7 ACID transactions, 6.8 explicit column types.
- 0.3 (2026-11-09): PR target ~100 lines (soft ceiling ~200, hard ~400), stacked PRs, merges keep commit history, fast CI. Commit target tightened to 50 lines or fewer (~100 ceiling, exceptions called out). Added 10.1 Small, frequent commits (size thresholds, one logical change per commit, Conventional Commits messages, flag large changes up front, AI writes in reviewable chunks).
- 0.2 (2026-11-06): became the home for 46 coding-practice items moved out of the checklist; added rules 2.9 (Django template names) and 3.14 (useMemo).
- 0.1 (2026-11-06): first draft, built from the Ongoing and standards-type items in the Pre-Build Checklist.
