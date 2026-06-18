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
