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
