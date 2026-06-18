# MASTER CODEX PROMPT - RICHIMO NEW-TECH CONTROL SHOP

You are a principal product engineer, UX architect, and design-system lead.

Build or redesign the RICHIMO control experience using the documents in this repository as the source of truth.

## Product Goal

Create one coherent RICHIMO experience for:

1. Customer Mobile WebApp/PWA
2. 21-inch In-store POS/Kiosk
3. Operator Console
4. Owner/Admin overview for demo validation

The system controls and sells services from all enabled store modules, such as washer, dryer, water, ice, EV charging, laundry locker, and assisted laundry orders. The UI must be capability-driven: only services enabled at a branch appear.

## Design Positioning

RICHIMO is a Clean-Tech Neighborhood Utility Platform.

The experience should feel:
- clean
- calm
- technologically trustworthy
- easy for first-time users
- friendly in Thai
- credible for investors and operators

Do not create a generic laundry marketplace. Do not copy the uploaded Behance UI. Use its useful patterns only: clear onboarding, booking steps, payment summary, order tracking, receipt, wallet, and help.

## Required Work Process

1. Read `AGENTS.md`.
2. Create `.agent/EXECPLAN_RICHIMO_V1.md`.
3. Inspect existing repository and brand assets.
4. Implement design tokens and typography first.
5. Build component showcase/Storybook states.
6. Create typed mock domain data and mock machine gateway.
7. Build Mobile primary flow.
8. Build POS primary flow.
9. Build Operator safe-control flow.
10. Add loading, empty, error, offline, timeout, and recovery states.
11. Add automated tests.
12. Run lint, typecheck, tests, and production build.

## Prototype Routes

```txt
/customer
/customer/scan
/customer/branch/[branchId]
/customer/machine/[machineId]
/customer/checkout
/customer/session/[sessionId]
/customer/orders
/customer/wallet
/customer/support

/pos
/pos/language
/pos/services
/pos/machines
/pos/program
/pos/payment
/pos/processing
/pos/success
/pos/help

/operator/login
/operator
/operator/machine/[machineId]
/operator/transactions
/operator/maintenance
/operator/audit

/admin
/demo
/design-system
```

## Mandatory Domain Rules

- Payment success and machine start are separate confirmations.
- A paid transaction can be `PAID_NOT_STARTED` and must have recovery UX.
- A machine command must include commandId, actor, machineId, expectedState, reason, timestamp, and idempotencyKey.
- UI must never directly talk to hardware.
- Critical commands require backend authorization and audit logging.
- POS auto-resets after inactivity and clears all personal data.
- Language and accessibility controls stay reachable on every POS step.

## Required Breakpoints

- Mobile: 390x844 baseline
- Tablet: 768x1024
- POS: 1920x1080 landscape baseline
- POS must remain usable at 1366x768

## Finish Conditions

- Every major button changes state or navigates.
- Thai copy is clear and non-technical.
- No overflow or clipped text.
- Touch target standards are met.
- Machine and payment recovery flows are demonstrated.
- Build passes.
- README explains how to run Customer, POS, Operator, Demo, and Design System routes.
