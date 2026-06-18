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
