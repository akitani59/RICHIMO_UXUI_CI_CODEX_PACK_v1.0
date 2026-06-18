# AGENTS.md - RICHIMO Product UI

## Mission
Build a trustworthy, touch-first control experience for RICHIMO stores. The product must work as a customer mobile PWA, a 21-inch in-store POS/kiosk, and an operator console while sharing one domain model and one design language.

## Read First
- `CODEX_START_HERE.md`
- `.agent/PLANS.md`
- `docs/01_PRODUCT_REQUIREMENTS.md`
- `docs/02_BRAND_CI.md`
- `docs/06_MACHINE_CONTROL_LOGIC.md`
- `docs/08_ACCEPTANCE_QA.md`

## Working Rules
- Inspect existing code and brand assets before creating files.
- Use an ExecPlan for multi-screen features or architecture changes.
- Keep domain logic out of presentation components.
- All machine commands go through a typed gateway interface.
- Payment, command, and machine states must be explicit state machines.
- Never show success from an optimistic UI assumption for money or hardware control.
- Every dangerous or irreversible operator command requires confirmation and reason logging.
- Thai is the default language; English and Simplified Chinese must be structurally supported.
- Use design tokens; do not scatter hex values, radii, shadows, or spacing constants.
- Use accessible labels, visible focus, keyboard support, and reduced-motion support.
- POS primary touch targets should be at least 72x72 CSS px; mobile controls at least 48x48.
- Status must use text + icon + color, never color alone.
- Prefer simple, calm motion. No decorative motion during payment or machine-start confirmation.

## Recommended Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- shadcn/ui or Radix primitives as owned source code
- Lucide icons
- TanStack Query for server state
- Zod for runtime contracts
- XState or a small typed reducer for critical state machines
- Storybook for component documentation and state review
- Playwright for user-flow tests
- Vitest for unit/state-machine tests

Do not pin versions in documentation. Use current stable releases compatible with the existing repository.

## Quality Gate
Before finishing a task, run the project-standard equivalents of:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

For UI changes, capture or inspect screenshots at mobile and POS breakpoints. Fix overflow, clipping, focus, loading, empty, error, and offline states.
