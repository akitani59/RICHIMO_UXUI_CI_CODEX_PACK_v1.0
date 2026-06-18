# RICHIMO UX/UI + CI Consolidated Requirements
This consolidated document is generated from the modular pack. Use modular files for Codex execution.

---

# 00 - Research Synthesis

## A. สิ่งที่เรียนรู้จาก Reference UI ที่ผู้ใช้อัปโหลด

ไฟล์อ้างอิง Behance มี 18 หน้าและแสดงระบบ Laundry Service Marketplace ที่ครอบคลุม:

- Onboarding / Account / OTP / Location permission
- ค้นหาร้านและแผนที่
- เลือกบริการและวันรับ-ส่ง
- เลือกชนิดเสื้อผ้า
- Payment / Wallet / E-receipt
- Order tracking / Rider map
- Chat / Video call / Review / Help Center
- Design system สีฟ้าและ Inter

### Pattern ที่ควรนำมาใช้

1. Step-by-step flow ที่ลดความสับสน
2. Summary ก่อนชำระเงิน
3. Order status timeline
4. Receipt และ transaction history
5. Help ที่เข้าถึงได้ง่าย
6. ใช้ Card และ status chip ทำให้ข้อมูลอ่านเร็ว

### สิ่งที่ไม่ควร Copy

1. เป็น Marketplace ค้นหาร้าน/ผู้ให้บริการ ซึ่งไม่ตรงกับ RICHIMO ที่ควบคุมสาขาและเครื่องของตนเอง
2. Controls หลายจุดมีขนาดเล็กเกินไปสำหรับ POS 21 นิ้ว
3. หน้าจอแน่นและมีขั้นตอนที่ไม่จำเป็นต่อ Self-service machine control
4. Identity สีฟ้า generic ไม่สร้างความแตกต่างของ RICHIMO
5. Video call และ provider review ไม่ใช่ Core Flow ของเครื่องในร้าน
6. การนับเสื้อผ้าเป็นชิ้นเหมาะกับบริการ Laundry Service แต่ไม่ควรถูกบังคับใน Self-service

## B. Product Insight

RICHIMO ต้องมี UX สองบุคลิกที่ใช้ CI เดียวกัน

### Mobile

- Personal
- Friendly
- ช่วยติดตามเวลาและการชำระเงิน
- รองรับ Scan QR และบริการรับ-ส่ง

### POS

- Public
- Fast
- ปุ่มใหญ่
- ปกป้องข้อมูลส่วนตัว
- Recover ได้เมื่อเงินหรือเครื่องมีปัญหา

## C. Repository / Design-System Inspiration

ใช้เป็นแนวทาง ไม่ใช่ copy-paste แบบไร้การควบคุม

- shadcn/ui: owned, customizable component source
- Radix Primitives: accessible interaction primitives
- Storybook: component states, visual review, documentation
- Lucide: consistent line icons
- Tremor: admin chart/dashboard pattern inspiration
- Next.js: web/PWA and kiosk deployment
- Expo: optional native mobile phase later

## D. Design Principle สรุป

> Familiar enough to use immediately, distinct enough to remember, safe enough to trust with money and machines.

---

# 01 - Product Requirements

## 1. Product Name

**RICHIMO Control Shop**  
Working names:

- Customer: RICHIMO App
- In-store: RICHIMO Smart POS
- Operator: RICHIMO Store Control
- Platform: RICHIMO OS

## 2. Product Objective

ให้ลูกค้าเลือกบริการ ชำระเงิน สั่งงานเครื่อง ติดตามสถานะ และรับความช่วยเหลือได้จาก Mobile หรือ POS โดยใช้ Domain และ Transaction เดียวกัน

## 3. Personas

### P1 - ลูกค้าหน้าร้านครั้งแรก

ต้องการเริ่มใช้งานเร็ว ไม่รู้หมายเลขเครื่องหรือขั้นตอน

### P2 - ลูกค้าประจำผ่าน Mobile

ต้องการสแกนเครื่อง ใช้คูปอง จ่ายเงิน และดูเวลาคงเหลือ

### P3 - ลูกค้าที่ไม่มี Smartphone

ต้องใช้ POS และ QR/เหรียญได้ครบ

### P4 - พนักงาน/Operator

ต้องดูสถานะ ช่วยลูกค้า Restart/Cancel/Refund ตามสิทธิ และบันทึกเหตุผล

### P5 - ช่าง

ต้องเห็น Error code, telemetry, command log และประวัติซ่อม

### P6 - เจ้าของ/นักลงทุน

ต้องเห็นรายได้ สถานะเครื่อง Downtime และเหตุการณ์ที่ตรวจสอบได้

## 4. Service Capabilities

แต่ละสาขามี `branchCapabilities` ซึ่งเปิด/ปิด Module ได้ เช่น

```txt
SELF_SERVICE_WASH
SELF_SERVICE_DRY
WATER_VENDING
ICE_VENDING
EV_CHARGING
LAUNDRY_LOCKER
DROP_OFF_LAUNDRY
PICKUP_DELIVERY
MEMBERSHIP
COUPON
COIN_PAYMENT
QR_PAYMENT
WALLET_PAYMENT
```

UI ต้องไม่แสดงบริการที่สาขาไม่ได้เปิดใช้งาน

## 5. Core Customer Jobs

1. เลือกสาขาหรือยืนยันสาขาปัจจุบัน
2. เลือกบริการ
3. เลือก/สแกนเครื่อง
4. เลือกโปรแกรมและ Add-on
5. ตรวจราคาและเวลา
6. ชำระเงิน
7. ยืนยันว่าเครื่องเริ่มทำงานจริง
8. ติดตามเวลาคงเหลือ
9. รับแจ้งเตือนและใบเสร็จ
10. ขอความช่วยเหลือเมื่อเกิดปัญหา

## 6. Non-functional Requirements

- Thai-first
- English + Simplified Chinese ready
- POS first interaction ภายใน 5 วินาที
- Primary service purchase ไม่เกิน 4 การตัดสินใจหลักก่อน Payment
- POS session timeout และ reset อัตโนมัติ
- Offline-aware
- Idempotent commands
- Audit log
- Responsive
- WCAG 2.2 AA direction
- No personal data retained on public POS after session

## 7. Scope V1 Prototype

### In Scope

- Mobile PWA
- POS/Kiosk
- Operator demo
- Mock payment
- Mock machine gateway
- Machine status simulator
- Receipt
- Recovery flows
- Design system showcase

### Out of Scope

- Real money movement
- Direct hardware commands
- Production OTP
- Production database
- Full accounting
- Native app store release
- Real refund settlement

---

# 02 - RICHIMO Brand CI for Digital Product

## Brand Concept

# CLEAN TECH CONFIDENCE

RICHIMO ไม่ใช่เพียงร้านซักผ้า แต่เป็นระบบบริการอัตโนมัติประจำชุมชน CI จึงต้องสื่อ 3 อย่างพร้อมกัน

1. Clean - สะอาด โปร่ง หายใจได้
2. Tech - เชื่อมต่อ ควบคุม ตรวจสอบได้
3. Confidence - การเงินและเครื่องจักรมีสถานะชัดเจน

## Brand Personality

- Friendly, not childish
- Smart, not complicated
- Premium, not luxury
- Energetic, not noisy
- Safe, not bureaucratic

## Logo Rules

- ใช้ Logo จริงจาก Brand assets เท่านั้น
- ห้าม redraw, stretch, recolor หรือใส่ effect โดยไม่มีไฟล์มาตรฐาน
- Codex ต้องสร้าง `brand-assets.ts` mapping จากไฟล์ที่พบ
- รองรับ logo-horizontal, logo-mark, monochrome-light, monochrome-dark
- Clear space ขั้นต่ำเท่ากับความสูงของตัวอักษร `R`
- POS attract screen ใช้ Horizontal Logo
- Mobile header ใช้ Mark + Wordmark ตามพื้นที่

## Provisional Color Direction

สีจริงต้อง Audit จาก Logo ก่อน final approve

| Token | Fallback | Purpose |
|---|---:|---|
| richimo.navy.900 | #0B1F3A | Trust, headers, POS frame |
| richimo.blue.600 | #1677FF | Primary action |
| richimo.aqua.500 | #19C2E6 | Clean-tech accent |
| richimo.sky.100 | #EAF8FC | Soft surfaces |
| richimo.white | #FFFFFF | Main surface |
| richimo.ink.900 | #101828 | Main text |
| richimo.slate.600 | #475467 | Secondary text |
| status.success | #0E9F6E | Complete/available |
| status.warning | #F79009 | Waiting/attention |
| status.danger | #D92D20 | Error/out of service |
| status.info | #1570EF | Processing/running |

### Color Usage

- Primary Blue = action
- Aqua = accent, progress, water/clean motif
- Green = available/success only
- Orange = waiting/coin/payment attention
- Red = failure, stop, maintenance only
- ห้ามใช้ gradient บนข้อความ
- ห้ามใช้สีมากกว่า 1 status color ใน CTA เดียว

## Typography

### Thai

- Preferred: Noto Sans Thai
- Alternative: IBM Plex Sans Thai

### English / Numerals

- Inter หรือ Font เดียวกับ Thai หากทดสอบ numeral แล้วชัดเจน

### POS Type Scale (1920x1080)

- Display: 56/64, 700
- H1: 44/52, 700
- H2: 34/42, 700
- Body Large: 28/38, 500
- Body: 24/34, 400
- Label: 20/28, 600
- Price/Timer: 64-88, 700

### Mobile Type Scale

- Display: 32/40
- H1: 28/36
- H2: 22/30
- Body: 16/24
- Label: 14/20
- Caption: 12/18

## Shape Language

- Mobile cards: radius 20-24
- POS cards: radius 24-32
- Buttons: radius 14 mobile, 20 POS
- Status pill: full radius
- Avoid excessive glassmorphism
- Shadows should be soft and functional, not decorative

## Iconography

- Lucide line icons as baseline
- Stroke 2 on mobile, 2.25-2.5 on POS
- Custom machine icons may be filled silhouettes for fast recognition
- Text label required for main actions
- Do not use icon-only critical actions

## Motion

- Duration: 120-240ms for UI feedback
- Progress motion may loop gently
- No celebration animation longer than 1 second on POS
- Payment and machine-start states use calm, explicit transitions
- Respect reduced-motion setting

## Photography / Illustration

- Use real clean store/machine photography where possible
- Avoid stock photos that imply home laundry service if screen controls machines
- Illustrations should use simple geometric wash/water motion

## Tone of Voice

Use short, direct, reassuring Thai

Preferred:
- `เลือกเครื่องที่ต้องการใช้`
- `ชำระเงินสำเร็จ กำลังส่งคำสั่งไปที่เครื่อง`
- `เครื่องเริ่มทำงานแล้ว`
- `ยังไม่หักเงิน กรุณาลองใหม่`

Avoid:
- `Transaction processing initiated`
- `เกิดข้อผิดพลาด Unknown`
- `กรุณารอสักครู่...` โดยไม่บอกว่ารออะไร

---

# 03 - UX Architecture and Screen Inventory

## Shared Navigation Model

### Customer Mobile

Bottom navigation:

1. หน้าแรก
2. สแกน
3. การใช้งาน
4. สิทธิพิเศษ
5. บัญชี

### POS

No persistent bottom navigation. Use a linear transaction flow with:

- Home
- Back
- Language
- Help
- Session timer

### Operator

Left rail or responsive navigation:

- Overview
- Machines
- Transactions
- Orders
- Maintenance
- Audit

## Mobile Screen Inventory

### Entry and Identity

- Splash
- Language
- Login/OTP (prototype mock)
- Consent/notification
- Branch detection

### Home

- Branch context
- Main services
- Active session
- Machine availability
- Promotions
- Help

### Self-service Flow

- QR scan
- Machine detail
- Program selection
- Add-ons
- Price summary
- Coupon
- Payment
- Processing
- Machine started
- Active session
- Completion
- Receipt

### Service Order Flow

- Drop-off / pickup service
- Bag/order details
- Pickup time
- Address
- Preferences
- Payment
- Tracking timeline

### Account

- Wallet
- Coupons
- Membership
- History
- Receipts
- Language
- Support

## POS Screen Inventory

1. Attract / idle loop
2. Language selection
3. Service home
4. Select machine or scan code
5. Program selection
6. Add-ons
7. Order summary
8. Payment method
9. QR/coin waiting
10. Payment confirmed
11. Sending command
12. Machine started
13. Receipt choice
14. Help / staff call
15. Recovery screen
16. Timeout warning
17. Session reset

## POS Home Layout

- Top: RICHIMO logo + branch + language/help
- Center: 2-4 large service cards based on capability
- Side/Bottom: active branch notices, promotion, accessibility
- Do not expose machine-grid complexity on first screen

## Operator Screen Inventory

- PIN Login
- Branch overview
- Machine grid
- Machine detail
- Transaction lookup
- Recovery queue
- Maintenance alerts
- Safe command confirm
- Audit history
- Kiosk health

## Progressive Disclosure

- Customer sees only choices needed now
- Operator sees technical information only after entering operator mode
- Error code details should have simple customer wording plus technical expansion for staff

---

# 04 - 21-inch POS / Kiosk UX Specification

## Baseline

- Screen: 21-inch landscape
- Primary resolution: 1920x1080
- Minimum supported: 1366x768
- Viewing distance: approximately arm's length
- Input: touch; mouse/keyboard fallback
- Public/shared device

## Design Targets

- Primary touch target: minimum 72x72 CSS px
- Main service card: minimum 320x220 at 1920x1080
- Primary CTA height: 80-96
- Secondary CTA height: 64-72
- Minimum space between primary targets: 16-24
- Never place destructive controls near primary purchase CTA

## Primary Flow

```txt
Attract
  -> Language
  -> Select Service
  -> Select Machine
  -> Select Program
  -> Review
  -> Payment
  -> Payment Confirmed
  -> Start Command
  -> Machine Started
  -> Receipt / Finish
```

The UI must distinguish these states:

1. `กำลังรอการชำระเงิน`
2. `ชำระเงินสำเร็จ`
3. `กำลังส่งคำสั่งไปที่เครื่อง`
4. `เครื่องตอบรับคำสั่งแล้ว`
5. `เครื่องเริ่มทำงานแล้ว`

## Attract Screen

- 8-15 second visual loop
- Clear CTA: `แตะหน้าจอเพื่อเริ่มใช้บริการ`
- Show languages: ไทย / English / 中文
- No personal content
- Show store availability summary only if reliable

## Machine Selection

Machine card includes:

- Machine number
- Type/size
- Status text
- Estimated duration or available now
- Price from
- Location hint, e.g. `แถวซ้าย เครื่องที่ 3`

Status:

- Available
- In use
- Reserved
- Finishing
- Maintenance
- Offline

Unavailable machine cards must not be tappable and must explain why.

## Program Selection

Show no more than 4 primary programs. Each card:

- Program name
- Suitable for
- Temperature
- Duration
- Price

Use a recommended badge for one default program, but never preselect a paid add-on without explicit consent.

## Payment

Supported capability-driven methods:

- QR PromptPay
- Coin
- Wallet/Member
- Card later

### QR

- Large QR
- Amount and expiry
- `ตรวจสอบยอดอัตโนมัติ`
- Manual refresh/help

### Coin

- Required amount
- Inserted amount
- Remaining amount
- Refund/change rules
- Hardware error handling

## Privacy and Session

- Reset after 45-60 seconds inactivity on non-payment screens
- Payment screen warning before reset
- Clear personal and transaction data after finish
- Do not show full phone number
- Receipt via QR, short code, or print depending on branch capability

## Accessibility Controls

Always reachable:

- Language
- Text size / high contrast option
- Help
- Back

## Error Recovery Examples

### Payment succeeded, machine did not start

Show:

`เราได้รับเงินแล้ว แต่เครื่องยังไม่เริ่มทำงาน`

Actions:

- Retry command safely
- Select staff help
- Generate recovery code
- Do not ask customer to pay again

### Network disconnected before payment confirmation

Show:

`กำลังตรวจสอบรายการชำระเงิน กรุณาอย่าชำระซ้ำ`

Poll backend and provide transaction lookup.

### Machine became unavailable before start

Offer:

- Transfer to compatible machine
- Refund request
- Staff assistance

## POS Performance

- First meaningful paint under 2 seconds on store network target
- Preload service catalog and machine summary
- No large decorative video blocking interaction
- Offline shell must load with clear connectivity state

---

# 05 - Customer Mobile WebApp / PWA Specification

## Positioning

Mobile is the personal companion to the store. It should reduce waiting, remember preferences, surface active sessions, and support repeat usage.

## Home Priority

1. Active machine/session
2. Scan QR / Start service
3. Nearby/current branch availability
4. Repeat last program
5. Coupons/membership
6. Drop-off or pickup service if enabled

## Key UX Rules

- Customer can use basic self-service without mandatory account creation where regulations and payment flow allow
- Account benefits are explained after value is shown
- One primary CTA per screen
- Preserve selected branch and machine context
- Use bottom sheet for short choices; full page for payment and critical confirmation
- Touch targets minimum 48x48

## Primary Mobile Flow

```txt
Home
 -> Scan QR
 -> Confirm machine
 -> Select program
 -> Review price/time
 -> Pay
 -> Payment confirmed
 -> Machine-start confirmation
 -> Active session
 -> Completion notification
 -> Receipt
```

## Active Session Card

Must show:

- Branch
- Machine number
- Current stage
- Remaining time
- Progress
- End-time estimate
- Notification status
- Help

## Order Tracking

For Drop-off/Pickup service, use timeline:

- Order received
- Picked up / dropped off
- Sorting
- Washing
- Drying
- Quality check
- Ready / out for delivery
- Completed

This pattern is adapted from the uploaded reference, but must use RICHIMO terminology and not marketplace/provider ratings.

## Wallet and Coupons

- Show wallet only if real settlement rules are defined
- Coupon application must show eligibility and final price before pay
- Expired/invalid coupon has a reason, not generic error

## Notifications

- Machine started
- 5 minutes remaining
- Completed
- Door/collection reminder if applicable
- Payment/recovery update

## PWA Requirements

- Installable manifest
- App icons from official brand assets
- Offline shell
- Deep links to session/order
- Push notification support architecture
- Safe update prompt; do not update in the middle of payment

## Mobile Privacy

- Mask phone and payment identifiers
- Request location only when needed
- Explain notification value before requesting permission
- Allow guest receipts via QR or transaction code

---

# 06 - Machine Control, Payment, and Recovery Logic

## Golden Rule

> UI expresses intent. Backend authorizes. Gateway executes. Machine confirms. Audit records.

The UI must never call hardware directly.

## Canonical Machine States

```txt
UNKNOWN
OFFLINE
AVAILABLE
RESERVED
PAYMENT_PENDING
PAID_NOT_STARTED
START_REQUESTED
START_ACCEPTED
RUNNING
PAUSED
FINISHING
COMPLETED
DOOR_LOCKED
DOOR_UNLOCKED
MAINTENANCE
ERROR
OUT_OF_SERVICE
```

## Canonical Payment States

```txt
CREATED
AWAITING_PAYMENT
PARTIALLY_PAID
PAID
EXPIRED
CANCELLED
REFUND_PENDING
REFUNDED
FAILED
RECONCILIATION_REQUIRED
```

## Session States

```txt
DRAFT
MACHINE_SELECTED
PROGRAM_SELECTED
PAYMENT_IN_PROGRESS
PAYMENT_CONFIRMED
COMMAND_IN_PROGRESS
ACTIVE
COMPLETED
RECOVERY_REQUIRED
CANCELLED
```

## Command Contract

```ts
type MachineCommand = {
  commandId: string;
  idempotencyKey: string;
  machineId: string;
  branchId: string;
  actor: {
    type: 'customer' | 'pos' | 'operator' | 'system';
    id?: string;
  };
  action: 'START' | 'STOP' | 'PAUSE' | 'RESUME' | 'UNLOCK' | 'RESET';
  expectedMachineState: string;
  paymentTransactionId?: string;
  reasonCode: string;
  requestedAt: string;
};
```

## Event Contract

```ts
type MachineEvent = {
  eventId: string;
  machineId: string;
  branchId: string;
  type: string;
  stateBefore?: string;
  stateAfter?: string;
  commandId?: string;
  occurredAt: string;
  source: 'machine' | 'gateway' | 'backend' | 'operator';
  payload: Record<string, unknown>;
};
```

## Required Transaction Sequence

1. Validate machine available
2. Lock/reserve machine temporarily
3. Create priced order
4. Start payment
5. Confirm payment from server-side provider webhook/poll
6. Create START command with idempotency key
7. Gateway sends command
8. Receive accepted/acknowledged result
9. Confirm machine telemetry indicates running
10. Mark session active
11. Release reservation on failure/timeout according to recovery rule

## Critical Recovery Cases

### A. Paid but not started

- Do not charge again
- Allow safe retry with same idempotency key or a linked recovery command
- Provide operator queue
- Refund or machine transfer route

### B. Started but UI disconnected

- Rehydrate from sessionId
- Show machine telemetry as source of truth
- Do not issue duplicate START

### C. QR expired while bank payment is late

- Reconcile provider transaction
- Hold user on verification screen
- Never infer failure only from local timer

### D. Machine reports wrong state

- Block new payment
- Mark `RECONCILIATION_REQUIRED`
- Notify operator

### E. Operator override

- Role permission
- Confirmation
- Reason code
- Optional note
- Full audit

## Safety

- STOP/UNLOCK/RESET are not ordinary customer actions
- Operator commands require least privilege
- Emergency and physical safety controls remain at hardware level
- UI must not imply safety override capability it does not have

---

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

---

# 08 - Acceptance Criteria and QA Matrix

## A. Functional Acceptance

### Mobile

- Scan mock QR identifies correct branch/machine
- Unavailable machine cannot proceed to payment
- Program changes price and duration correctly
- Payment mock produces server-confirmed state
- Active session can reload by URL/sessionId
- Receipt matches order

### POS

- Starts from clean idle state
- Language persists only during session
- Capability-disabled services do not appear
- Session times out safely
- Payment and machine start are visually separate
- Recovery code generated for paid-not-started scenario
- Finish returns to idle and clears session data

### Operator

- Requires PIN/mock role
- Shows machine state and last event
- Critical command requires confirmation and reason
- Command creates audit entry
- Operator cannot issue command outside role permissions

## B. Visual Acceptance

- 390x844 mobile has no horizontal scroll
- 768x1024 remains usable
- 1920x1080 POS uses space without tiny controls
- 1366x768 POS does not clip primary actions
- Thai line breaks are natural
- Price and timer are readable from arm's length
- Status is not communicated by color alone

## C. Accessibility Acceptance

- Keyboard navigation works
- Visible focus ring
- Mobile controls >=48x48
- POS primary targets >=72x72
- Contrast meets WCAG AA direction
- Dialog focus trapped and restored
- Form labels and errors announced
- Reduced motion supported
- Text zoom/reflow does not hide actions

## D. Reliability Acceptance

Test scenarios:

1. Slow API
2. API 500
3. Kiosk offline
4. Payment delayed
5. Payment duplicate webhook
6. Machine start timeout
7. Machine reports running after UI timeout
8. Browser refresh during active session
9. Coin acceptor error
10. POS inactivity timeout

## E. Security/Privacy Acceptance

- No secret keys in client
- No direct hardware endpoint in UI
- PII masked on POS
- Session cleared on finish/timeout
- Operator actions audited
- Role checks server-side
- Transaction id not guessable sequentially

## F. Test Automation

- Unit tests for state reducers/machines
- Contract tests for mock gateway
- Playwright happy path mobile
- Playwright happy path POS
- Playwright paid-not-started recovery
- Visual snapshots for key breakpoints

## G. Sign-off Checklist

- Product owner
- UX/UI
- Frontend
- Backend/IoT
- QA
- Security/Privacy
- Store operations

---

# 09 - Recommended Implementation Architecture

## Prototype Architecture

```txt
Next.js App Router
TypeScript
Tailwind CSS
shadcn/ui + Radix primitives
Lucide
TanStack Query
Zod
Typed local/mock gateway
Storybook
Vitest
Playwright
```

## Production Monorepo

```txt
apps/
  customer-pwa/
  pos-kiosk/
  operator-console/
packages/
  design-tokens/
  ui-web/
  domain/
  api-client/
  machine-sdk/
  observability/
  mock-gateway/
```

## Layering

```txt
UI Components
  -> Feature Controllers
    -> Domain Services / State Machines
      -> API Client
        -> Backend Orchestrator
          -> Payment Provider / IoT Gateway
            -> Machine
```

## Boundary Rules

- UI does not import machine transport implementation
- API contracts validated with Zod
- Domain types shared across apps
- Branch capabilities fetched from backend/config
- Machine telemetry is server state
- UI local state only for ephemeral interaction

## Observability

Log:

- transactionId
- sessionId
- commandId
- machineId
- branchId
- user channel (mobile/pos/operator)
- state transition
- latency
- error code

Do not log full PII or payment secrets.

## Deployment

- Customer PWA and POS can deploy separately in production
- POS uses kiosk-mode browser and pinned release channel
- Implement health endpoint and build/version display in operator mode
- Updates must not interrupt active transaction

---

# 10 - Thai UX Copy Deck

## Home

- `วันนี้ต้องการใช้บริการอะไรครับ`
- `เลือกบริการที่ต้องการ`
- `สแกน QR ที่หน้าเครื่อง`
- `ดูเครื่องว่างในสาขานี้`

## Machine

- `เครื่องหมายเลข 03`
- `ว่าง พร้อมใช้งาน`
- `กำลังทำงาน เหลือประมาณ 18 นาที`
- `ปิดซ่อมชั่วคราว กรุณาเลือกเครื่องอื่น`

## Program

- `เหมาะสำหรับเสื้อผ้าทั่วไป`
- `ใช้เวลาประมาณ 35 นาที`
- `ตรวจสอบราคาและโปรแกรมก่อนชำระเงิน`

## Payment

- `ยอดที่ต้องชำระ`
- `สแกน QR เพื่อชำระเงิน`
- `กรุณาอย่าปิดหน้านี้ระหว่างตรวจสอบยอด`
- `ชำระเงินสำเร็จ`
- `ยังไม่พบยอดชำระ กรุณารอสักครู่`

## Machine Start

- `กำลังส่งคำสั่งไปที่เครื่อง`
- `เครื่องตอบรับแล้ว กำลังเริ่มทำงาน`
- `เครื่องเริ่มทำงานแล้ว`

## Recovery

- `เราได้รับเงินแล้ว แต่เครื่องยังไม่เริ่มทำงาน`
- `กรุณาอย่าชำระเงินซ้ำ`
- `ระบบกำลังลองเชื่อมต่ออีกครั้ง`
- `ใช้รหัสนี้เมื่อติดต่อพนักงาน: RCM-4821`
- `เลือกเครื่องอื่นที่รองรับโปรแกรมเดียวกัน`

## Completion

- `ซักเสร็จแล้ว กรุณารับผ้าที่เครื่อง 03`
- `ขอบคุณที่ใช้บริการ RICHIMO`
- `รับใบเสร็จผ่าน QR`

## Error Writing Formula

Every error message should answer:

1. เกิดอะไรขึ้น
2. เงินหรือเครื่องอยู่ในสถานะใด
3. ลูกค้าต้องทำอะไรต่อ
4. ขอความช่วยเหลืออย่างไร

---

# 11 - Delivery Plan for Grammick House

## Phase 0 - Discovery (1-2 days)

- Audit existing repo
- Audit brand assets
- Confirm hardware list and controller protocol
- Confirm payment methods
- Confirm branch capabilities
- Confirm languages
- Produce information architecture and wireframes

## Phase 1 - Design System (2-4 days)

- Tokens
- Typography
- Icons
- Core components
- Storybook/showcase
- Mobile and POS variants

## Phase 2 - Clickable Prototype (4-7 days)

- Mobile happy path
- POS happy path
- Operator overview
- Mock payment/gateway
- Demo data

## Phase 3 - Failure and Recovery (3-5 days)

- Offline
- Payment delay
- Paid-not-started
- Machine transfer
- Recovery code
- Audit log

## Phase 4 - Backend/IoT Contract (parallel)

- API contracts
- WebSocket/SSE events
- Command idempotency
- Roles
- Reconciliation

## Phase 5 - Production Hardening

- Real authentication
- Payment provider
- IoT gateway
- Observability
- Security review
- Store pilot

## Approval Gates

### Gate 1 - CI Approved

Logo, colors, typography, components approved

### Gate 2 - UX Approved

Mobile/POS happy path tested with non-technical users

### Gate 3 - Recovery Approved

Money/machine failure scenarios tested

### Gate 4 - Pilot Ready

Real branch configuration, support SOP, rollback plan
