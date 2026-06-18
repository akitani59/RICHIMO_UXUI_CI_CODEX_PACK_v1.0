# 07 - Shared Design System

## Foundations

- Token-first
- Thai-first typography
- Touch-first sizing
- Capability-driven service modules
- Explicit states
- Shared components with POS variants

## Component Families

### Foundation

- Logo
- Typography
- Icon
- Surface
- Divider
- Spacer

### Input

- Button
- IconButton
- SegmentedControl
- RadioCard
- Checkbox
- TextField
- OTPField
- NumberPad
- LanguageSelector

### Service Discovery

- ServiceCard
- BranchCard
- MachineCard
- ProgramCard
- AddOnCard
- PromotionCard

### Transaction

- OrderSummary
- PriceBreakdown
- CouponField
- PaymentMethodCard
- QRPaymentPanel
- CoinProgressPanel
- ReceiptCard

### Status

- StatusBadge
- ProgressRing
- Countdown
- StateTimeline
- ConnectivityBanner
- AlertPanel
- RecoveryPanel

### Navigation

- MobileBottomNav
- POSHeader
- POSStepIndicator
- OperatorSidebar
- Breadcrumb

### Operator

- MachineGrid
- MachineTelemetry
- CommandDialog
- AuditTable
- MaintenanceCard

## Required Component States

Every interactive component documents:

- default
- hover
- focus-visible
- pressed
- selected
- disabled
- loading
- success
- warning
- error
- offline where applicable

## Responsive Variants

Prefer component variants over media-query-only resizing:

```ts
<Button size="mobile-lg" />
<Button size="pos-primary" />
<MachineCard density="mobile" />
<MachineCard density="pos" />
```

## Status Semantics

| Meaning | Text | Icon | Color |
|---|---|---|---|
| Available | ว่าง | check-circle | green |
| Running | กำลังทำงาน | activity | blue |
| Waiting | รอดำเนินการ | clock | orange |
| Maintenance | ปิดซ่อม | wrench | red/neutral |
| Offline | ไม่เชื่อมต่อ | wifi-off | gray/red |

## Storybook / Showcase

Create stories for:

- all component states
- long Thai text
- English and Chinese copy
- high contrast
- reduced motion
- 1366x768 POS constraint
- dark POS attract screen only if approved

## Design Review Rule

No screen is approved from the happy path screenshot alone. Review must include loading, empty, error, offline, timeout, and recovery states.
