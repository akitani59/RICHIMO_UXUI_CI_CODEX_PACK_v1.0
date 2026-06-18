# ExecPlan: RICHIMO V1 Product UI

## Status

All planned V1 phases are implemented. Phase 06 review found and fixed the
operator-login form semantics issue; no open P0 or P1 findings remain.

## 1. Goal and Non-goals

### Goal

Build a Thai-first, touch-first V1 prototype for:

- Customer mobile PWA
- 21-inch POS/kiosk
- Operator console

The three surfaces will share domain contracts, explicit payment/session/machine
state models, design tokens, and an application-facing machine gateway boundary.
The V1 must demonstrate the required happy paths and recovery paths without
connecting to real money or hardware.

### Non-goals

- Real payment settlement, refunds, OTP, or production identity
- Direct browser-to-machine communication
- A real IoT transport or undocumented hardware protocol
- Native mobile applications
- Production database, accounting, or deployment infrastructure
- Final brand-color approval before official logo assets are supplied
- Screen implementation before this plan, route map, token direction, and
  gateway placeholders are reviewed

## 2. Current Repository Observations

- The repository is a documentation/design specification pack, not an
  initialized application.
- There is no `package.json`, source directory, test runner, build script, or
  installed UI library.
- The directory is not currently a Git working tree.
- Guidance is supplied in `AGENTS.md`, `CODEX_START_HERE.md`, `.agent/PLANS.md`,
  `docs/00_RESEARCH_SYNTHESIS.md` through `docs/09_IMPLEMENTATION_ARCHITECTURE.md`,
  and `specs/MACHINE_STATE_MATRIX.md`.
- Provisional design tokens exist in `design-tokens/tokens.json` and
  `design-tokens/tokens.css`.
- `assets/README_ASSETS.md` describes desired asset names, but no logo,
  photography, machine image, or app-icon binaries are present.
- There are therefore no existing routes, scripts, packages, UI libraries, or
  package-level conflicts to preserve or resolve.

## 3. User Flows Affected

### Customer mobile

`Home -> Scan/select machine -> Program -> Review -> Mock payment -> Command
confirmation -> Active session -> Completion -> Receipt`

### POS/kiosk

`Attract -> Language -> Service -> Machine -> Program -> Review -> Mock payment
-> Payment confirmed -> Command confirmation -> Machine started -> Receipt ->
Session reset`

### Operator

`PIN -> Overview -> Machine detail -> Safe command confirmation -> Reason entry
-> Command result -> Audit result`

### Required recovery flows

- Paid but machine did not start
- UI disconnected after machine start
- Delayed payment confirmation after QR expiry
- Machine state mismatch/reconciliation required
- Kiosk offline, API failure, command timeout, and inactivity timeout

## 4. Domain and State Changes

Create framework-independent domain modules for:

- Branch capabilities and service visibility
- Machine, payment, customer session, command, and recovery states
- Program, add-on, pricing, order, receipt, and transaction contracts
- Role permissions and operator command policy
- State transition guards and transition audit metadata

Use explicit typed reducers or XState machines for payment, machine command, and
session workflows. UI components may render state and dispatch intent only.

The machine boundary will be an application-facing TypeScript interface. Its V1
implementation will be deterministic mock infrastructure. No hardware endpoint,
transport, payload, or safety capability will be inferred.

## 5. File-by-file Implementation Plan

### Phase 01: Discovery and review package

- `.agent/EXECPLAN_RICHIMO_V1.md`: living execution plan
- `docs/IMPLEMENTATION_DECISIONS.md`: repository inventory, architecture
  proposal, route/component maps, token review, gateway placeholders, risks,
  dependencies, and open questions

### Phase 02: Foundation after review

- `package.json`: project scripts and dependency declarations
- `src/app/`: Next.js App Router shells and reviewed route namespaces
- `src/styles/`: token consumption, typography, focus, motion, and global styles
- `src/design-system/`: owned primitives and stateful component variants
- `src/brand/brand-assets.ts`: map only assets that actually exist
- `src/domain/`: contracts, state reducers/machines, guards, selectors
- `src/gateways/`: interfaces plus local mock implementations
- `src/features/`: controllers/use cases kept separate from presentation
- `.storybook/` and stories: component/state review
- `tests/`: domain, contract, accessibility, and user-flow tests

### Phase 03: Customer mobile

Implement only the approved V1 self-service flow, active session rehydration,
receipt, offline/error states, and 390x844/768x1024 responsive behavior.

### Phase 04: POS/kiosk

Implement the linear public-device flow, 72px minimum primary targets, session
timeout/reset, privacy clearing, payment/command separation, and recovery.

### Phase 05: Operator

Implement mock PIN/role entry, overview, machine detail, recovery queue, guarded
commands, reason logging, and audit display.

### Phase 06: Review and hardening

Complete state showcases, accessibility checks, responsive screenshots, failure
simulation, automated tests, and the project quality gate.

## 6. Safety and Failure Handling

- Money success is rendered only from confirmed server/mock-server state.
- Machine success is rendered only after command acknowledgement and simulated
  running telemetry; acknowledgement alone is not machine-start success.
- All commands carry a unique command ID and idempotency key.
- Duplicate payment events and duplicate command requests must converge safely.
- `STOP`, `UNLOCK`, and `RESET` remain operator-only prototype intents and
  require permission, confirmation, reason code, and audit record.
- Paid-not-started never asks the customer to pay again.
- Offline and unknown states block purchase and explain the next safe action.
- POS completion and timeout clear personal and transaction display state.
- The mock must not suggest that software can bypass physical safety controls.

## 7. Test Plan

- Unit tests for state transitions, guards, capability filtering, pricing, and
  permission policy
- Contract tests for the mock gateway, idempotency, timeout, and event ordering
- Component stories for default, focus, disabled, loading, error, offline,
  timeout, recovery, long Thai, English, Chinese, high contrast, and reduced
  motion
- Playwright flows for mobile happy path, POS happy path, paid-not-started
  recovery, refresh/rehydration, duplicate webhook, and POS timeout/reset
- Keyboard, focus trap/restore, labels, live-region, contrast, and target-size
  checks
- Visual inspection at 390x844, 768x1024, 1366x768, and 1920x1080
- Final commands: `npm run lint`, `npm run typecheck`, `npm run test`,
  `npm run build`

## 8. Rollback Plan

- Keep each phase independently reviewable and avoid mixing screens with
  foundation changes.
- Preserve domain contracts behind adapters so a mock implementation can be
  replaced without changing presentation components.
- Keep provisional token changes isolated in the token source and generated
  mappings so brand approval can be applied centrally.
- If a route or state-machine decision is rejected, revert only that phase's
  scoped files; no database or external service migration exists in V1.

## 9. Progress Checklist

- [x] Read required project guidance and Phase 01 prompt
- [x] Inventory repository, routes, packages, scripts, and UI libraries
- [x] Inventory actual brand assets
- [x] Review provisional design tokens
- [x] Draft route map and component map
- [x] Draft application-facing machine gateway placeholders
- [x] Create implementation decisions report
- [x] Create this ExecPlan
- [x] Review and approve Phase 01 decisions
- [x] Initialize application and implement Phase 02 foundations
- [x] Audit supplied RICHIMO CI reference images and record findings
- [x] Apply approved CI palette to tokens and design-system showcase
- [x] Review design system and mock gateway before screens
- [x] Implement mobile flow
- [x] Implement POS flow
- [x] Implement operator flow
- [x] Complete acceptance QA and final verification

## 10. Final Verification Evidence

Phase 01 evidence:

- Repository inventory found documentation, token, prompt, and specification
  files only.
- No `package.json`, application routes, source code, scripts, or installed UI
  dependencies exist.
- Asset inventory found only `assets/README_ASSETS.md`; official brand binaries
  are missing.
- The route map, component map, token review, and gateway interface placeholders
  are documented in `docs/IMPLEMENTATION_DECISIONS.md`.
- No screens were created.
- Runtime quality-gate commands are not applicable yet because no application or
  package scripts exist.

Phase 02 evidence:

- Next.js App Router, TypeScript, Tailwind, Radix Dialog, Lucide, Zod, Vitest,
  Testing Library, and ESLint are configured.
- `design-tokens/tokens.css` is generated from the JSON token source.
- `/design-system` provides mobile/POS variants, status semantics, interaction
  states, high-contrast toggle, reduced-motion rules, payment/command
  separation, recovery copy, and dangerous-action confirmation.
- Typed session transitions preserve separate payment-confirmed,
  command-in-progress, and active states.
- The mock machine gateway validates runtime contracts, enforces expected-state
  reconciliation, and caches results by idempotency key.
- `npm run lint`: passed with no warnings.
- `npm run typecheck`: passed.
- `npm run test`: 4 files and 8 tests passed.
- `npm run build`: passed; `/` and `/design-system` are statically rendered.
- In-app Browser screenshot inspection was attempted twice but the Windows
  sandbox denied creation of the browser helper process. HTTP route verification
  is recorded separately; responsive visual sign-off remains pending review in
  an environment where the Browser plugin can launch.
- Two supplied CI JPEG references were preserved in `assets/brand-reference/`.
  Their palette, logo anatomy, typography direction, accessibility contrast, and
  production asset gaps are documented in
  `docs/13_RICHIMO_BRAND_CI_AUDIT.md`.

Phase 03 evidence:

- Implemented the customer route flow from `/mobile` through scan, machine,
  program, review, mock payment, command confirmation, active session, receipt,
  and paid-not-started recovery.
- Branch capabilities filter the visible service catalog.
- Unavailable machines are blocked before payment.
- Payment confirmation, command acknowledgement, and running telemetry remain
  separate domain states.
- Customer sessions persist locally for URL refresh/rehydration in the
  prototype.
- Added PWA manifest, production service-worker registration, and offline shell.
- Official app icons remain intentionally absent until approved artwork exists.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test`: 6 files and 13 tests passed.
- `npm run test:e2e`: mobile Chromium happy path passed at 390x844.
- `npm run build`: passed with all mobile routes generated.
- Reviewed screenshots at 390x844 and 768x1024 with no horizontal overflow or
  clipped primary controls. Evidence is stored in `test-artifacts/`.

Phase 04 evidence:

- Implemented `/pos` as a touch-first public kiosk flow with Thai, English, and
  Simplified Chinese language entry structure.
- Service, machine, program, review, QR/coin mock payment, command, active,
  receipt, timeout/reset, and paid-not-started recovery states are present.
- Payment confirmation, gateway acknowledgement, and running telemetry are
  rendered as separate states.
- Inactivity resets non-payment sessions while payment-protected states remain
  recoverable; completion clears the public transaction view.
- Playwright covers POS happy path, inactivity reset, and paid-not-started
  recovery.
- Reviewed screenshots at 1366x768 and 1920x1080 with no clipped attract-screen
  controls.

Phase 05 evidence:

- Implemented `/operator/login`, `/operator`, and
  `/operator/machines/[machineId]`.
- Demo staff and manager roles enforce command permission policy.
- Dangerous commands require confirmation, reason code, and optional note.
- Commands are submitted through `MockMachineGateway`; results are persisted to
  the prototype audit display.
- Playwright verifies unauthorized reset denial and accepted manager reset with
  an audit record.
- Reviewed login and machine-detail screenshots at 1440x900.

Phase 06 evidence:

- `REVIEW_REPORT.md` records severity, evidence, fixes, and accepted prototype
  limitations.
- Fixed the P1 operator login issue by using a semantic form submit path.
- No open P0 or P1 findings remain.
- `npm.cmd run lint`: passed.
- `npm.cmd run typecheck`: passed.
- `npm.cmd run test`: 8 files and 18 tests passed.
- `npm.cmd run test:e2e`: 6 Playwright tests passed.
- `npm.cmd run build`: passed; Next.js generated all mobile, POS, operator,
  manifest, and design-system routes.
- Production preview route verification is performed from the final build on
  port 3100.
