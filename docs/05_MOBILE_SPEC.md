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
