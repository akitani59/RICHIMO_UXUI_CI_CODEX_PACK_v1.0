# RICHIMO Design V2 Research and Review Brief

Review date: June 18, 2026

Interactive review room: `/design-v2-review`

Approval status: **Approved on June 18, 2026** for the Clean Industrial
Hospitality direction, supplied prototype assets, and coordinated concept work
across Mobile Home, POS Attract, and Operator Overview.

Representative concept result: **8.4/10 approved**, up from the 6.5/10
baseline. Imagery improved from 3.5/10 to 8.6/10. The three P1 findings from
the first concept review were fixed and independently verified.

## Executive Decision

The current interface scores **6.5/10** in an independent senior design review.
It is structurally sound, safe, and usable, but visually reads as a polished
prototype rather than a distinctive premium product.

Recommended direction:

> **Clean Industrial Hospitality** — commercial-machine confidence expressed
> with warm, calm, service-oriented digital design.

This direction learns from the visual rhythm of the supplied Behance reference
without copying its purple/neon palette, navigation, layouts, illustrations, or
screen compositions.

## Independent Scorecard

| Dimension | Score | Review evidence |
|---|---:|---|
| Visual hierarchy | 7.0 | Main actions are clear; several mobile sections carry similar weight and POS leaves too much inactive space |
| Brand expression | 7.0 | CI palette is consistent; real logo, wave language, and machine imagery are underused |
| Typography | 6.5 | Thai is readable; hierarchy and mixed Thai/English terminology need refinement |
| Layout and spacing | 6.5 | Orderly but occasionally over-spacious; operator telemetry uses little of its available area |
| Imagery | 3.5 | Current screens rely on text, icons, and cards despite newly supplied machine assets |
| Interaction clarity | 7.5 | Primary actions, machine status, and dangerous commands are explicit |
| Accessibility | 6.5 | Core contrast and semantics are sound; secondary text and control affordance need further review |
| Mobile suitability | 7.0 | Flow and targets are appropriate; home lacks emotional and operational richness |
| POS/kiosk suitability | 6.5 | Touch sizing is strong; large-screen composition is not yet fully used |
| Operator suitability | 7.5 | Safety structure is strong; operational density and visualization are limited |

## Current Strengths to Preserve

- Explicit payment, command, and machine-running states
- Large mobile and POS touch targets
- Calm Deep Teal, Warm Gold, Soft Cream, and Charcoal CI
- Direct Thai-first flow and visible machine status
- Strong separation of dangerous operator actions
- Shared component and token architecture

## Highest-impact Design Gaps

1. Replace fabricated `R` brand placeholders with supplied artwork.
2. Use real washer and dryer imagery as product/service communication.
3. Create a RICHIMO-specific visual language from the logo wave motif.
4. Recompose mobile home around active service, availability, and one main CTA.
5. Recompose POS attract around machine/service imagery and reachable action.
6. Introduce intentional card tiers rather than one repeated card treatment.
7. Refine Thai typography, line height, metadata, and numeric emphasis.
8. Add operator health summaries, event timelines, trends, and alerts.
9. Standardize Thai-first terminology with English used only as supporting text.
10. Expand focus, pressed, selected, loading, offline, and reduced-motion review.

## Supplied Asset Audit

### `public/Upload/logo.webp`

- Useful as the current horizontal logo lockup.
- Raster, approximately header-scale, with a white background.
- Suitable for light surfaces in the prototype.
- Not a replacement for transparent SVG, reversed, monochrome, or small-size
  production masters.

### `public/Upload/favifooter.png`

- High-resolution icon-only mark.
- Useful for app icon, compact header, footer, operator sidebar, and POS brand
  moment after derivative optimization.
- Visible white canvas must be removed or intentionally framed before use.

### Washer and dryer WebP files

- Real commercial-machine imagery adds credibility unavailable in the current
  UI.
- Neutral silver product photography fits the proposed industrial direction.
- Images should be used as product portraits, not as status indicators.
- Machine state, availability, safety, price, and progress must remain live UI
  text/icon elements.
- Prepare crops for `1:1`, `4:3`, and tall POS hero use without overwriting the
  originals.

## Behance Reference: What to Learn

Adopt conceptually:

- Strong alternation between hero, feature, and compact cards
- One obvious primary action per decision step
- Real imagery integrated inside cards rather than placed decoratively nearby
- Clear selected states and persistent confirmation actions
- Consistent content rhythm across a multi-screen journey
- High contrast between transaction content and supporting metadata

Do not copy:

- Purple and neon-lime palette
- Exact card compositions, navigation, icons, characters, or photography
- Home laundry pickup assumptions that conflict with machine-control flows
- Phone mockup presentation as application layout
- Decorative density during payment or machine-start confirmation

## Global Repository Research

The research did not identify a mature laundry-specific repository that should
become RICHIMO's visual foundation. The stronger strategy is to combine proven
patterns from specialized systems.

### Adopt directly or adapt

| Source | Best use for RICHIMO | Decision |
|---|---|---|
| [shadcn/ui](https://github.com/shadcn-ui/ui) | Owned, customizable accessible component source and composition patterns | Continue using the owned-source approach; restyle fully to RICHIMO |
| [Radix Primitives](https://github.com/radix-ui/primitives) | Dialog, focus, keyboard, and interaction behavior | Continue for behavior, not visual identity |
| [React Aria](https://github.com/adobe/react-spectrum) | Touch/mouse/keyboard behavior, internationalization, advanced accessible controls | Reference or adopt selectively where Radix/native controls are insufficient |
| [Saleor Storefront](https://github.com/saleor/storefront) | Mobile-first multi-step transaction structure, server-truth confirmation, image-gallery discipline | Study flow and composition; do not import commerce domain assumptions |
| [Tremor](https://github.com/tremorlabs/tremor) | Accessible Tailwind/Radix dashboard charts and metric patterns | Adapt selectively for operator health and trends |
| [Carbon Design System](https://github.com/carbon-design-system/carbon) | Dense operational tables, toolbar hierarchy, enterprise status patterns | Reference for operator information architecture |
| [Fluent UI](https://github.com/microsoft/fluentui) | Enterprise navigation, accessible-by-default controls, gradual system architecture | Reference for operator behavior and density |
| [react-simple-keyboard](https://github.com/hodgef/react-simple-keyboard) | On-screen keyboard if POS later requires text or numeric entry | Keep optional; avoid adding it before a real input need exists |

### Reference only / do not adopt

| Source | Reason |
|---|---|
| Shopify Polaris React | Deprecated and archived in January 2026; its license also restricts use to Shopify-related applications |
| Generic laundry app clones | Typically weak accessibility, incomplete state handling, or home pickup assumptions |
| Full Material/Fluent visual themes | Would erase RICHIMO's CI if adopted wholesale |
| Dashboard templates | Often optimize screenshot density rather than operator decisions and safety |

## Evidence from Primary Sources

- shadcn/ui describes itself as customizable open code intended as a starting
  point for an owned component library.
- React Spectrum/React Aria emphasizes adaptive, accessible behavior across
  mouse, touch, keyboard, screen readers, and international languages.
- Saleor's current storefront documents mobile-first multi-step checkout,
  dedicated confirmation, server truth, image handling, and focus management.
- Tremor provides accessible React dashboard components built on Tailwind and
  Radix.
- Carbon's data-table guidance focuses on efficient organization and display of
  operational data.
- WCAG 2.2 target-size guidance requires at least 24x24 CSS pixels or sufficient
  spacing; RICHIMO intentionally keeps stricter 48px mobile and 72px POS targets.

## Proposed Visual System

### Composition

- Use asymmetric but calm layouts: one visual anchor, one task anchor.
- Reserve full-bleed brand color for attract, active session, and key status.
- Use white transaction surfaces on cream; use teal for navigation and primary
  action; use gold as controlled emphasis.
- Reduce repeated equal-size cards. Introduce hero, primary, compact, and data
  card tiers.

### Typography

- Thai UI: Noto Sans Thai or another approved high-legibility Thai family.
- Latin brand/marketing: Nunito direction from CI references.
- Use tabular numerals for price, timer, cycle, and machine numbers.
- Limit each screen to a clear display, heading, body, metadata, and numeric
  emphasis hierarchy.

### Imagery

- Integrate machine images into service and selection cards.
- Use neutral or teal-tinted product-image fields rather than fake lifestyle
  photography.
- Keep QR, payment total, machine state, and error information free from
  decorative imagery.

### Brand motif

- Derive a low-contrast wave/ripple asset from approved logo geometry only
  after asset review.
- Use it in attract, empty, and completion moments.
- Hide decorative patterns from assistive technology.
- Never animate the wave as payment or machine progress.

## Surface Direction

### Mobile

- Compact real-logo header.
- Hero service/status card with washer or dryer imagery.
- Active session appears before secondary service discovery.
- Availability, duration, and price are scan-friendly metadata.
- Sticky bottom confirmation action for transactional steps.

### POS

- Real commercial machine image as the main visual anchor.
- Short Thai orientation copy and one dominant start button in the lower-right
  reachable zone.
- Language selection becomes a clearly interactive control.
- During transactions, reduce decoration and prioritize step, total, status,
  and next action.

### Operator

- Dense but calm overview with availability, running, maintenance, recovery, and
  offline summaries.
- Machine detail shows health, current cycle, last communication, event
  timeline, and safety-relevant alerts.
- Tables and charts answer operational questions; they are not decorative.
- Dangerous command panel remains visually isolated from telemetry.

## Review Questions

1. Approve **Clean Industrial Hospitality** as the Design V2 direction?
2. Approve use of the supplied machine images as primary product imagery?
3. Should the operator console remain Thai-first with English technical terms
   in parentheses, or use English-first for staff?
4. Is the current raster logo approved for prototype use while SVG masters are
   prepared?
5. After approval, should the first representative redesign be Mobile Home,
   POS Attract, or all three key surfaces as a coordinated concept set?

## Recommendation

Approve the direction and create three representative designs together:

1. Mobile Home
2. POS Attract
3. Operator Overview

Review them as one brand family before rolling the style across transaction and
recovery routes. This avoids polishing one surface into a visual language that
does not scale to the others.
