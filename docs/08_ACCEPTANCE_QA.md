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
