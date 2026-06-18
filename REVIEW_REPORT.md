# RICHIMO V1 Product Review

Review date: 2026-06-18

Scope: Phase 02 foundations, Phase 03 mobile PWA, Phase 04 POS/kiosk, and Phase 05 operator console.

## Summary

No open P0 or P1 issues remain after review fixes. The prototype keeps payment confirmation, command acknowledgement, and machine-running telemetry as separate states. Operator commands use the typed machine gateway, role policy, confirmation, reason entry, and audit logging.

## Findings

### P1 - Fixed: Operator login was click-only

Evidence: `src/features/operator/operator-console.tsx` now uses a semantic form submit path. Before the fix, login depended only on a click handler, reducing keyboard and browser automation reliability.

Recommended fix: Keep operator authentication entry as a form with an explicit submit button.

Status: Fixed and covered by the final quality gate.

### P2 - Prototype-only operator identity

Evidence: Operator login uses demo PIN values and local browser storage. This is appropriate for V1 review, but it is not production authentication.

Recommended fix: Replace demo PIN auth with backend-issued, branch-scoped sessions and server-side audit persistence before pilot.

Status: Accepted prototype limitation.

### P2 - Official logo and app icons are missing

Evidence: The UI uses token-driven placeholder brand geometry. CI JPEG references are preserved in `assets/brand-reference/`; no approved vector master exists.

Recommended fix: Add approved SVG/PNG masters under `assets/brand-source/` and configure manifest icons after artwork approval.

Status: Accepted external asset dependency.

### P3 - Story coverage is lighter than production

Evidence: Routes and automated tests cover core happy and recovery paths, but Storybook does not yet contain every long-copy, high-contrast, reduced-motion, loading, empty, and error variant.

Recommended fix: Add full state stories before design-system handoff.

Status: Backlog.

## Review Checklist

- Product logic: Pass. Branch capabilities filter services, and unavailable machines are blocked before payment.
- Payment/machine state separation: Pass. Payment success never implies machine-start success.
- Touch usability: Pass. POS primary targets are at least 72px; mobile controls are at least 48px.
- Thai copy: Pass for prototype screens. English and Simplified Chinese are structurally supported.
- Accessibility: Pass for labels, visible focus, semantic forms, status text + icon + color, confirmation, and reduced motion.
- Privacy on public POS: Pass. Receipt completion and inactivity reset public session state; payment-protected states do not reset silently.
- Error recovery: Pass for paid-not-started, reconciliation, unavailable machine, permission denial, and inactivity timeout.
- Component duplication: Pass. Shared design-system primitives are reused across all three surfaces.
- Build/test quality: Pass. Lint, typecheck, unit, e2e, and production build are final gates.
- Visual consistency: Pass. CI values are tokenized; reviewed screenshots show no obvious clipping or horizontal overflow.

## Verification Evidence

- `npm.cmd run lint`: passed.
- `npm.cmd run typecheck`: passed.
- Unit tests: 8 files, 18 tests.
- Playwright: 6 cross-surface tests.
- `npm.cmd run build`: passed; Next.js generated all mobile, POS, operator, and design-system routes.
- Mobile: `test-artifacts/richimo-mobile-home-390.png`, `test-artifacts/richimo-mobile-home-768.png`.
- POS: `test-artifacts/richimo-pos-attract-1366.png`, `test-artifacts/richimo-pos-attract-1920.png`.
- Operator: `test-artifacts/richimo-operator-login-1440.png`, `test-artifacts/richimo-operator-machine-1440.png`.
