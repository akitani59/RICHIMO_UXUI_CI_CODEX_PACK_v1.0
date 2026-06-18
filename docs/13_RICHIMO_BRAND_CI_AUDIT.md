# 13 - RICHIMO Brand CI Audit from Supplied References

## Document Status

- Audit date: June 16, 2026
- Purpose: translate the newly supplied CI references into actionable digital
  product guidance
- Status: CI palette and digital direction approved; production artwork pending
- Scope: logo anatomy, color, typography, pattern, photography, UI translation,
  accessibility, and missing master assets

This document supersedes the provisional visual direction in
`docs/02_BRAND_CI.md` where the two documents conflict. Safety, accessibility,
status semantics, touch targets, and machine/payment rules remain unchanged.

## Reference Files

| Repository file | Resolution | SHA-256 | Use |
|---|---:|---|---|
| `assets/brand-reference/richimo-logo-composition-reference.jpeg` | 2752x1536 | `1CBF714C69A61C0139D59770BE3A8CC66289788D77FBAE8C8A9C74B5A4B9288C` | Logo composition and lockup reference |
| `assets/brand-reference/richimo-ci-board-reference.jpeg` | 2816x1536 | `6941DB84BA17D33CA1C69CBBC59A8F97B5CAB54512FC327F7A5EB88CE67E42F7` | Palette, typography, pattern, signage, social, and uniform reference |

Both files are JPEG raster references. The second filename supplied by the user
indicates an AI-generated image, and visible text artifacts confirm that it must
not be treated as an exact production specification.

## Confidence Levels

### High confidence

- Brand name: `RICHIMO`
- Thai pronunciation line: `(ริชิโมะ)`
- Core palette names and hex values printed on the CI board
- Primary brand character: warm, clean, community-oriented, and water-related
- Mark structure: rounded arch, gold `R`, layered waves, deep-teal field
- Wordmark color: charcoal
- Displayed Latin typography direction: Nunito Bold / Nunito Regular

### Medium confidence

- Horizontal and stacked lockups are intended variants
- The wave pattern is a secondary brand device for environmental graphics and
  supporting surfaces
- Cream should replace cool blue-white as the dominant branded background
- Gold should be an accent rather than the main digital action color

### Low confidence / requires master files

- Exact logo geometry, kerning, proportions, clear space, and minimum size
- Exact internal wave colors and gradients
- Whether the wordmark is live Nunito or custom letterforms
- Thai wordmark font and exact baseline relationship
- Monochrome, reversed, small-size, favicon, and embroidery variants
- Contact information and body copy shown in mockups

## Brand Interpretation

The supplied CI shifts RICHIMO away from a generic blue clean-tech product and
toward a warmer neighborhood utility brand.

The identity combines:

1. **Reliability** through charcoal typography and a stable rounded mark
2. **Clean utility** through teal and flowing water lines
3. **Friendly value** through warm gold and rounded letterforms
4. **Local approachability** through cream surfaces and the Thai pronunciation
5. **Operational confidence** through simple, high-recognition shapes

Recommended positioning:

> Warm Clean-Tech Confidence for everyday neighborhood services.

## Logo Anatomy

### Mark

- Outer form: rounded arch with a flat lower edge
- Primary field: Deep Teal
- Letterform: large Warm Gold `R`
- Lower motif: layered waves crossing the bottom of the mark
- Character: friendly and memorable, without looking childish

### Wordmark

- Uppercase `RICHIMO`
- Rounded geometric sans-serif appearance
- Charcoal rather than pure black
- Wide, calm spacing
- Thai pronunciation line appears smaller below or near the wordmark

### Observed lockups

1. Horizontal: mark left, wordmark right, Thai pronunciation below the right end
2. Compact horizontal: small mark left, wordmark right
3. Stacked: mark above, wordmark below, Thai pronunciation beneath
4. Icon only: mark without wordmark

### Digital use recommendation

| Context | Preferred lockup |
|---|---|
| POS attract screen | Horizontal lockup |
| Mobile header | Compact horizontal when space permits |
| Mobile bottom navigation / favicon | Icon only |
| Operator login | Stacked or horizontal |
| Receipt and transaction document | Horizontal monochrome or full-color lockup |

Do not crop the JPEG reference into production logos. It contains a cream
background, compression, texture, and unknown geometry. Use it only for review
until transparent SVG/PNG masters are supplied.

## Core Palette

The following values are explicitly printed on the supplied CI board.

| Proposed token | CI name | Hex | Digital role |
|---|---|---:|---|
| `brand.teal.700` | Deep Teal | `#0D7377` | Primary brand/action, navigation, focus, large surfaces |
| `brand.gold.500` | Warm Gold | `#D4AF37` | Accent, selected details, premium cue, illustration |
| `brand.cream.50` | Soft Cream | `#FFF8E7` | Branded page background and warm surface |
| `brand.charcoal.800` | Charcoal | `#36454F` | Main text, wordmark, strong neutral |

### Supporting colors observed but not specified

- Muted blue-green wave
- Darker teal shadow/edge
- Pale cream line pattern

These supporting colors must be sampled from vector masters or formally
specified before becoming production tokens.

## Accessibility Audit

Calculated WCAG contrast ratios for the printed palette:

| Foreground / background | Ratio | Guidance |
|---|---:|---|
| Deep Teal on Soft Cream | 5.31:1 | Passes AA for normal text |
| Charcoal on Soft Cream | 9.35:1 | Strong body-text pairing |
| Warm Gold on Soft Cream | 1.99:1 | Fails for text and essential icons |
| White on Deep Teal | 5.62:1 | Passes AA for normal text |
| Charcoal on Warm Gold | 4.71:1 | Passes AA for normal text |

Rules:

- Use Charcoal on Cream for body text.
- Use white or Cream text on Deep Teal for primary actions.
- Use Warm Gold for accents, borders, badges, highlights, and large decorative
  areas, not for small text on Cream.
- If a gold button is used, pair it with Charcoal text and verify all states.
- Status colors remain semantic and separate from brand colors.
- Do not use teal alone to mean success or gold alone to mean warning.

## Typography

### Evidence from the CI board

- Latin display direction: `Nunito Bold`
- Latin body direction: `Nunito Regular`
- An unspecified accent font is mentioned but not demonstrated reliably

### Digital recommendation

| Language/content | Recommendation |
|---|---|
| Thai UI | Noto Sans Thai |
| Latin headings and marketing | Nunito |
| Latin UI and numerals | Nunito or Noto Sans Thai after numeral testing |
| Machine numbers, prices, timers | A highly legible tabular-numeral style |
| Logo wordmark | Supplied artwork only; never rebuild with a font |

Nunito does not by itself solve Thai UI typography. Use Noto Sans Thai for Thai
clarity and pair it with Nunito where a warmer Latin voice is useful. Validate
weight, x-height, numeral width, and line breaking at POS distance.

## Pattern Language

The CI board uses repeating semicircular waves with small circular ripple
centers in teal and gold.

Recommended uses:

- Store window bands
- Receipt footer or empty-state background
- POS attract-screen supporting area
- Campaign/social background
- Packaging or printed collateral

Avoid:

- Behind transaction totals, QR codes, form fields, timers, or error messages
- Full-screen high-density pattern during payment or machine start
- Animation that suggests machine or payment progress

For digital products, create a simplified vector pattern with lower density and
reduced contrast. The pattern must be decorative and hidden from assistive
technology.

## Photography and Environmental Direction

The board suggests:

- Bright, clean storefronts
- Natural warm light
- Cream signage with teal/gold identity
- Friendly customers in real service contexts
- Deep-teal staff uniforms with a small gold mark

Production guidance:

- Prefer real RICHIMO branches, machines, staff, and customers.
- Avoid relying on generated storefront dimensions or equipment placement.
- Do not use mockup contact details or generated text.
- Obtain consent and privacy clearance for identifiable people.
- Keep machine availability and safety status in UI, not embedded in photos.

## Digital Product Translation

### Surfaces

- Page background: Soft Cream or a near-white accessible derivative
- Cards and transaction panels: white or very pale cream
- POS frame/navigation: Deep Teal
- Main text: Charcoal
- Dividers: a neutral derived from Charcoal at low opacity

### Actions

- Primary CTA: Deep Teal with white/Cream text
- Secondary CTA: light surface with Deep Teal text and border
- Selected state: teal border/ring with text or icon confirmation
- Gold: controlled accent, not the default CTA color
- Destructive actions: retain semantic red, never recolor to brand gold

### Shape

The rounded arch in the mark supports the existing rounded component language.
Use soft rounded rectangles, but do not copy the logo silhouette onto every card
or button. Reserve the arch shape for brand moments, illustration frames, or
service-category markers.

### Motion

- Use gentle horizontal wave motion only in non-critical attract or loading
  contexts.
- Payment and command confirmation remain calm and mostly static.
- Respect reduced-motion settings.

## Approved Token Migration

The migration was approved on June 16, 2026. The token source now includes the
CI colors and routes product semantics through explicit aliases:

```txt
brand.primary        -> #0D7377 Deep Teal
brand.accent         -> #D4AF37 Warm Gold
surface.brand        -> #FFF8E7 Soft Cream
text.brand           -> #36454F Charcoal
action.primary       -> Deep Teal
action.primaryText   -> White or Soft Cream
focus.ring           -> Deep Teal or a verified darker derivative
```

Keep status tokens (`success`, `warning`, `danger`, `info`, `offline`) independent
and test them on Cream and white surfaces.

## Required Production Assets

Request these from the brand owner or designer:

- `logo-horizontal.svg`
- `logo-stacked.svg`
- `logo-mark.svg`
- `logo-monochrome-light.svg`
- `logo-monochrome-dark.svg`
- Transparent PNG exports at approved sizes
- App icon and favicon package
- Pattern SVG tile
- Brand font license/files or approved web-font source
- Clear-space and minimum-size specification
- CMYK/Pantone/RGB color specification
- Small-size and embroidery simplifications

## Immediate Decisions

1. Treat the supplied palette as the preferred CI direction.
2. Treat the two JPEGs as references, not production logo files.
3. Do not use generated mockup text, contact details, or storefront geometry.
4. The app token source and `/design-system` review surface now use the approved
   palette.
5. Production logo usage remains blocked until vector masters are supplied.

## Review Checklist

- [x] Confirm Deep Teal, Warm Gold, Soft Cream, and Charcoal direction
- [ ] Confirm `(ริชิโมะ)` spelling and preferred placement
- [ ] Supply vector logo masters
- [ ] Confirm Nunito licensing and Thai companion font
- [x] Approve digital contrast adjustments
- [ ] Approve simplified pattern tile
- [x] Apply updated CI to `/design-system`
- [x] Approve CI palette gate
- [ ] Complete responsive visual sign-off at mobile and POS breakpoints
