# ExecPlan: RICHIMO Design V2

## Status

Discovery and independent design critique are complete. The direction was
approved on June 18, 2026. The coordinated representative concept set is now in
implementation for Mobile Home, POS Attract, and Operator Overview.

## Goal

Raise RICHIMO from a reliable functional prototype to a distinctive,
production-quality product experience across mobile, POS/kiosk, and operator
surfaces without weakening accessibility, payment safety, machine-state
clarity, or Thai-first usability.

## Design Position

**Clean Industrial Hospitality**

- Clean: calm hierarchy, generous but purposeful space, clear status
- Industrial: real commercial machine imagery, operational confidence
- Hospitality: warm cream surfaces, friendly Thai copy, approachable guidance

The approved Deep Teal, Warm Gold, Soft Cream, and Charcoal palette remains.
The purple/neon palette and screen compositions in the Behance reference are
not part of the RICHIMO direction.

## Review Gates

1. [x] Approve the scorecard and design position.
2. [x] Approve asset usage and image-processing direction.
3. [x] Approve revised tokens and component hierarchy.
4. [x] Approve representative mobile, POS, and operator design concepts.
5. [x] Implement the shared design-system changes for the representative set.
6. [x] Roll out the representative surfaces with responsive and state QA.

No broad screen redesign begins before gates 1-4 are reviewed.

## Review Evidence

- `/design-v2-review` presents the independent scorecard, supplied assets,
  Behance adopt/avoid analysis, repository matrix, and three-surface concept
  proposal.
- Desktop screenshot:
  `test-artifacts/richimo-design-v2-review-1440.png`
- Mobile screenshot:
  `test-artifacts/richimo-design-v2-review-390.png`
- Mobile review viewport has no horizontal overflow at 390px.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run test`, and
  `npm.cmd run build` pass.
- Mobile Home, POS Attract, and Operator Overview use the approved Design V2
  direction and supplied assets.
- Independent re-review score: **8.4/10**, up from the 6.5/10 baseline.
- Imagery improved from 3.5/10 to 8.6/10 in the first V2 review.
- All three P1 review findings are closed:
  - Mobile content and bottom navigation occupy separate layout areas.
  - Mobile service hierarchy exposes icon, name, time/price, and availability.
  - POS language controls are 92x72px and visible without viewport overflow at
    1366x768.
- `npm.cmd run test:e2e`: 6 flows passed after the P1 fixes.
- Final screenshots:
  - `test-artifacts/richimo-v2-mobile-home-390.png`
  - `test-artifacts/richimo-v2-mobile-services-390.png`
  - `test-artifacts/richimo-v2-mobile-home-768.png`
  - `test-artifacts/richimo-v2-pos-attract-1366.png`
  - `test-artifacts/richimo-v2-pos-attract-1920.png`
  - `test-artifacts/richimo-v2-operator-overview-1440.png`

## Proposed Rollout

### Phase D1 - Brand asset integration

- Map the supplied logo, mark, washer, and dryer assets.
- Verify ownership, transparency, crop, resolution, and production suitability.
- Replace fabricated `R` placeholders.
- Create optimized derivative images only from approved supplied assets.

### Phase D2 - Visual foundations

- Refine type scale, spacing rhythm, card hierarchy, elevation, image ratios,
  status presentation, and branded wave treatment.
- Add purposeful surface variants: hero, machine, transaction, operational.
- Keep status colors independent from brand colors.

### Phase D3 - Mobile redesign

- Build a service-led home with one primary action, active-session prominence,
  real machine imagery, availability, and clearer progression.
- Use sticky bottom actions in transactional steps.
- Preserve 48px minimum controls and state-machine behavior.

### Phase D4 - POS redesign

- Replace the split placeholder attract composition with real machine imagery
  and a reachable primary action zone.
- Use the large canvas for service explanation, availability, and orientation.
- Preserve 72px minimum controls, inactivity reset, and payment protection.

### Phase D5 - Operator redesign

- Increase information density with machine health, cycle progress, alert
  severity, event timeline, and audit summaries.
- Keep dangerous actions visually isolated and confirmation-protected.
- Use charts only where a comparison or trend improves a decision.

### Phase D6 - Validation

- Review loading, empty, error, offline, timeout, recovery, and long-copy states.
- Test mobile, tablet, 1366x768, 1440x900, and 1920x1080.
- Run accessibility, visual regression, unit, e2e, and production-build gates.

## Success Measures

- Representative concept score improves from 6.5/10 toward the 8.5/10 rollout
  target. The approved concept set reached 8.4/10.
- Imagery score improves from 3.5/10 to at least 8/10.
- No regression in task completion, state separation, touch targets, or WCAG.
- Users can identify service, machine state, price, and next action at a glance.
- The three products feel related without forcing identical density or layout.

## Rollback

- Keep V1 state/domain logic unchanged behind presentation components.
- Land visual foundations before route-wide redesigns.
- Keep each surface independently revertible.
- Do not replace supplied original assets; generate derivatives separately.
