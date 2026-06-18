# RICHIMO V1 Implementation Decisions

## Review Status

Phase 01 architecture was approved on June 16, 2026. Phase 02 implements the
foundation and remains at the design-system review gate; feature screens are not
yet authorized.

Approval is required for:

1. Route map
2. Component and ownership map
3. Approved CI token direction
4. Machine gateway interface placeholders

## Current State

### Repository

The repository currently contains product guidance, UX specifications, prompt
files, provisional tokens, and a machine-state matrix. It has no initialized
web application.

| Area | Finding |
|---|---|
| Runtime | None |
| Routes | None |
| Packages | No `package.json` or lockfile |
| Scripts | None |
| Source code | None |
| Tests | None |
| UI libraries | None installed |
| Git | Directory is not a Git working tree |
| Tokens | `design-tokens/tokens.json`, `design-tokens/tokens.css` |
| Brand binaries | None present |
| Asset guidance | `assets/README_ASSETS.md` only |

There are no current UI-library conflicts. The main future integration risk is
mixing Radix/shadcn interaction state, Tailwind utility values, and token values
without one token-to-component mapping.

### Brand assets

Two CI reference JPEGs were supplied on June 16, 2026 and are stored under
`assets/brand-reference/`. They establish a preferred teal/gold/cream/charcoal
direction, but they are not production logo files. The full audit is recorded in
`docs/13_RICHIMO_BRAND_CI_AUDIT.md`.

The following production source slots remain missing:

- `logo-horizontal.svg`
- `logo-mark.svg`
- `logo-light.svg`
- `logo-dark.svg`
- `app-icon.png`

Do not create, redraw, recolor, or infer these variants. Until supplied, use a
neutral development placeholder labelled as missing, not a simulated RICHIMO
logo. The approved palette is applied to the design-system showcase, but app
icon/PWA and exact logo approval remain blocked by official vector assets.

### Design-token review

The token files centralize brand, neutral, status, radius, spacing, touch, and
motion values. The brand layer now uses the approved CI palette.

Before UI implementation, extend the reviewed token source with:

- Semantic foreground/background/border/action tokens
- Typography families, weights, sizes, line heights, and numeral treatment
- Focus ring, disabled, overlay, elevation, and high-contrast tokens
- POS and mobile component sizes
- Breakpoint/container intent
- Motion easing and reduced-motion behavior
- Status icon/text mappings in code, separate from raw colors

The CI color direction is approved from the supplied references. Exact artwork
colors remain subject to confirmation from vector masters. `tokens.css` is
generated from `tokens.json`; they are not competing sources of truth.

## Proposed Architecture

Use one Next.js App Router application for the V1 prototype, with explicit route
namespaces for the three surfaces. Keep domain, application controllers,
contracts, and gateway interfaces framework-independent so they can move into
packages if the product becomes the production monorepo described in
`docs/09_IMPLEMENTATION_ARCHITECTURE.md`.

```txt
src/
  app/
    (public)/
    mobile/
    pos/
    operator/
    api/mock/
  brand/
  design-system/
  domain/
    branch/
    catalog/
    machine/
    payment/
    session/
    transaction/
    operator/
  features/
  gateways/
    machine/
    payment/
  mocks/
  i18n/
  styles/
```

Layering:

```txt
Routes and presentation
  -> feature controllers/use cases
    -> domain state and policy
      -> typed gateway interfaces
        -> mock adapters in V1
```

Presentation components do not import mock adapters or machine transports.
Telemetry and payment confirmation are server/mock-server state. Local UI state
is limited to ephemeral interaction.

## Route Map

Route names are stable review targets; individual step screens may use nested
layouts while preserving reloadable IDs for active/recovery states.

| Surface | Proposed route | Purpose |
|---|---|---|
| Shared | `/` | Channel chooser in development; deployment may redirect |
| Mobile | `/mobile` | Home, branch context, active session priority |
| Mobile | `/mobile/scan` | Mock QR scan and manual code entry |
| Mobile | `/mobile/machines/[machineId]` | Confirm machine and availability |
| Mobile | `/mobile/sessions/new/program` | Program and optional add-ons |
| Mobile | `/mobile/sessions/new/review` | Price/time/coupon summary |
| Mobile | `/mobile/sessions/new/payment` | Mock payment and verification |
| Mobile | `/mobile/sessions/[sessionId]/starting` | Command progress |
| Mobile | `/mobile/sessions/[sessionId]` | Active/completed session |
| Mobile | `/mobile/sessions/[sessionId]/receipt` | Receipt |
| Mobile | `/mobile/recovery/[recoveryId]` | Paid-not-started/reconciliation |
| POS | `/pos` | Attract/idle entry |
| POS | `/pos/session/[sessionId]/language` | Session-scoped language |
| POS | `/pos/session/[sessionId]/services` | Capability-filtered services |
| POS | `/pos/session/[sessionId]/machines` | Machine selection |
| POS | `/pos/session/[sessionId]/program` | Program selection |
| POS | `/pos/session/[sessionId]/review` | Order review |
| POS | `/pos/session/[sessionId]/payment` | QR/coin mock flow |
| POS | `/pos/session/[sessionId]/starting` | Payment/command state separation |
| POS | `/pos/session/[sessionId]/receipt` | Receipt choice and finish |
| POS | `/pos/session/[sessionId]/recovery` | Safe recovery and staff help |
| Operator | `/operator/login` | Mock PIN/role entry |
| Operator | `/operator` | Branch overview |
| Operator | `/operator/machines` | Machine grid |
| Operator | `/operator/machines/[machineId]` | Telemetry, events, safe actions |
| Operator | `/operator/recovery` | Recovery queue |
| Operator | `/operator/transactions/[transactionId]` | Transaction lookup |
| Operator | `/operator/maintenance` | Alerts/work-order placeholders |
| Operator | `/operator/audit` | Command and action audit history |
| Showcase | `/showcase` | Development-only component/state review |

The initial V1 implementation may limit navigation to the core flows while
retaining this map as the ownership boundary. Account, wallet, marketplace-like
discovery, pickup/delivery, and analytics routes are not required for V1.

## Component and Ownership Map

### Shared design system

- Foundations: `BrandLogo`, typography, icons, surfaces, dividers
- Inputs: `Button`, `IconButton`, `RadioCard`, `Checkbox`, `TextField`,
  `NumberPad`, `LanguageSelector`
- Discovery: `ServiceCard`, `BranchContext`, `MachineCard`, `ProgramCard`,
  `AddOnCard`
- Transaction: `OrderSummary`, `PriceBreakdown`, `PaymentMethodCard`,
  `QRPaymentPanel`, `CoinProgressPanel`, `ReceiptCard`
- Status: `StatusBadge`, `ProgressRing`, `Countdown`, `StateTimeline`,
  `ConnectivityBanner`, `AlertPanel`, `RecoveryPanel`
- Feedback: `Dialog`, `ConfirmDialog`, `Toast/LiveRegion`, skeleton and empty
  states

Shared components own visuals, accessibility, responsive variants, and emitted
user intent. They do not own pricing, permissions, machine transitions, payment
confirmation, or command execution.

### Surface composition

| Surface | Components |
|---|---|
| Mobile | `MobileShell`, `MobileBottomNav`, `ActiveSessionCard`, scan input, compact cards |
| POS | `POSFrame`, `POSHeader`, `POSStepIndicator`, `SessionTimer`, large cards, accessibility controls |
| Operator | `OperatorShell`, `OperatorSidebar`, `MachineGrid`, `MachineTelemetry`, `CommandDialog`, `AuditTable` |

### Domain/application ownership

| Concern | Owner |
|---|---|
| Capability filtering | Branch domain policy |
| Price/duration calculation | Catalog/order domain service |
| Payment transitions | Payment state machine |
| Session transitions | Session state machine |
| Command eligibility | Machine/role policy |
| Command submission | Application use case through gateway interface |
| Telemetry refresh | Query/controller layer |
| Reason and audit validation | Operator domain/application layer |
| Copy/localization | i18n message catalogs |

## Machine Gateway Interface Placeholders

These interfaces describe what the application needs from an adapter. They are
not hardware APIs and deliberately contain no protocol, endpoint, credential,
topic, register, or vendor payload.

```ts
type MachineId = string;
type BranchId = string;
type CommandId = string;
type IdempotencyKey = string;

type MachineState =
  | 'UNKNOWN'
  | 'OFFLINE'
  | 'AVAILABLE'
  | 'RESERVED'
  | 'PAYMENT_PENDING'
  | 'PAID_NOT_STARTED'
  | 'START_REQUESTED'
  | 'START_ACCEPTED'
  | 'RUNNING'
  | 'PAUSED'
  | 'FINISHING'
  | 'COMPLETED'
  | 'DOOR_LOCKED'
  | 'DOOR_UNLOCKED'
  | 'MAINTENANCE'
  | 'ERROR'
  | 'OUT_OF_SERVICE';

type MachineSnapshot = {
  machineId: MachineId;
  branchId: BranchId;
  state: MachineState;
  observedAt: string;
  lastEventId?: string;
  errorCode?: string;
};

type MachineCommandAction =
  | 'START'
  | 'STOP'
  | 'PAUSE'
  | 'RESUME'
  | 'UNLOCK'
  | 'RESET';

type SubmitMachineCommand = {
  commandId: CommandId;
  idempotencyKey: IdempotencyKey;
  machineId: MachineId;
  branchId: BranchId;
  actor: {
    type: 'customer' | 'pos' | 'operator' | 'system';
    id?: string;
  };
  action: MachineCommandAction;
  expectedMachineState: MachineState;
  paymentTransactionId?: string;
  reasonCode: string;
  requestedAt: string;
};

type MachineCommandStatus =
  | 'PENDING'
  | 'ACCEPTED'
  | 'REJECTED'
  | 'TIMED_OUT'
  | 'CONFIRMED'
  | 'RECONCILIATION_REQUIRED';

type MachineCommandResult = {
  commandId: CommandId;
  status: MachineCommandStatus;
  recordedAt: string;
  machineSnapshot?: MachineSnapshot;
  errorCode?: string;
};

interface MachineGateway {
  getMachine(machineId: MachineId): Promise<MachineSnapshot>;
  listMachines(branchId: BranchId): Promise<readonly MachineSnapshot[]>;
  submitCommand(command: SubmitMachineCommand): Promise<MachineCommandResult>;
  getCommand(commandId: CommandId): Promise<MachineCommandResult>;
}
```

Review questions for the backend/IoT owner:

- Is reservation part of the machine gateway, order orchestration, or another
  backend service?
- Which telemetry proves `RUNNING` for each machine family?
- Which actions are physically supported per machine type and role?
- What are acknowledgement, start-confirmation, and reconciliation timeouts?
- Which error codes are safe to expose to customers versus operators?
- What event ordering and delivery guarantees exist?

Until answered, the mock adapter may simulate documented states and failures but
must not claim hardware fidelity.

## Dependencies to Reuse

- Existing product and UX guidance in `docs/`
- Existing canonical state names and command/event contracts
- `design-tokens/tokens.json` as the provisional token source
- `design-tokens/tokens.css` after synchronization strategy is approved
- `specs/MACHINE_STATE_MATRIX.md` for channel-specific status behavior

There are no existing runtime dependencies to reuse.

## Dependencies to Add

Add current stable, mutually compatible releases only when Phase 02 begins; do
not pin versions in this document.

| Dependency | Reason |
|---|---|
| Next.js + React + TypeScript | App Router, PWA/web surfaces, typed UI |
| Tailwind CSS | Token-backed responsive styling |
| Radix primitives / owned shadcn source | Accessible interactive primitives |
| Lucide | Consistent labelled iconography |
| TanStack Query | Server/mock-server state and rehydration |
| Zod | Runtime validation at contracts and route boundaries |
| XState or typed reducers | Explicit critical workflow state; choose after spike |
| next-intl or equivalent | Thai-first route-safe message structure |
| Storybook | State, breakpoint, and accessibility review |
| Vitest + Testing Library | Domain and component tests |
| Playwright | End-to-end, breakpoint, and recovery flows |

Avoid adding charting, animation, form, or global-state libraries until a
documented V1 requirement justifies them.

## Risks

- Missing official brand assets block logo mapping, app icons, and final color
  audit.
- Hardware semantics and telemetry proof are not yet defined by an IoT owner.
- Payment mocks can accidentally imply real settlement unless clearly labelled
  and driven through server-confirmed mock events.
- A single prototype app can leak POS session state into other surfaces unless
  route layouts and storage namespaces are isolated.
- Thai, English, and Chinese expansion may expose layout assumptions if copy is
  embedded in components.
- Divergence between JSON and CSS token files could create inconsistent visuals.
- Public POS privacy and timeout behavior require tests beyond screenshots.
- Scope can expand into pickup/delivery, wallet, membership, or analytics before
  the core machine-control flow is trustworthy.

## Open Questions

1. Can official logo variants, app icon, store photography, and machine imagery
   be supplied before Phase 02 visual approval?
2. Should V1 use a single deployable app as proposed, or must the three surfaces
   be independently deployable from the first prototype?
3. Which branch capabilities and machine types should the demo fixture include?
4. Which mock payment methods are mandatory for V1: QR only, or QR and coin?
5. What timeout values should be approved for POS inactivity, payment warning,
   command acknowledgement, and running confirmation?
6. Which operator roles may issue `STOP`, `PAUSE`, `RESUME`, `UNLOCK`, and
   `RESET` in the prototype?
7. Is XState preferred for inspectable workflow diagrams, or are typed reducers
   preferred to minimize dependencies?
8. Should `/showcase` supplement Storybook, or should Storybook be the only
   component-review surface?

## Decision Gate

Do not implement screens until reviewers approve or amend the route map, token
direction, component ownership, and machine gateway placeholders above. After
approval, Phase 02 should build the design-system foundations, domain state
machines, and deterministic mock gateways before any multi-screen flow.

## Phase 02 Implementation Notes

- The single-app prototype architecture is now initialized.
- Typed reducers were selected over XState for the first foundation because the
  current critical transition set is small and fully covered by unit tests.
- The `/design-system` route was selected instead of Storybook for the first
  review surface. Storybook can be added when component volume or visual
  regression workflows justify the additional runtime.
- The token JSON is the source of truth and generates `tokens.css`.
- No official brand binary was found during the repeated asset audit. No color
  token was changed based on an inferred logo.
- The gateway remains application-facing and transport-neutral. It contains no
  hardware protocol or endpoint assumptions.
- The foundation and CI direction were reviewed and approved before Phase 03
  mobile feature routes were implemented.

## Phase 03 Mobile Implementation Notes

- The approved mobile route map is implemented for the primary self-service
  flow.
- Prototype session persistence uses a browser repository abstraction so active
  sessions can rehydrate by URL without coupling components to storage.
- Mock payment confirmation is asynchronous and must complete before a machine
  command can be created.
- Command acknowledgement does not imply running; a separate telemetry
  confirmation moves the session to `ACTIVE`.
- The recovery route retains the paid transaction and command record, displays a
  recovery code, and never asks the customer to pay again.
- PWA shell and manifest are implemented without fabricated app icons.
