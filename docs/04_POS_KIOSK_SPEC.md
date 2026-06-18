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
