export type PaymentState =
  | "CREATED"
  | "AWAITING_PAYMENT"
  | "PARTIALLY_PAID"
  | "PAID"
  | "EXPIRED"
  | "CANCELLED"
  | "REFUND_PENDING"
  | "REFUNDED"
  | "FAILED"
  | "RECONCILIATION_REQUIRED";

export type SessionState =
  | "DRAFT"
  | "MACHINE_SELECTED"
  | "PROGRAM_SELECTED"
  | "PAYMENT_IN_PROGRESS"
  | "PAYMENT_CONFIRMED"
  | "COMMAND_IN_PROGRESS"
  | "ACTIVE"
  | "COMPLETED"
  | "RECOVERY_REQUIRED"
  | "CANCELLED";

export type SessionEvent =
  | { type: "SELECT_MACHINE" }
  | { type: "SELECT_PROGRAM" }
  | { type: "START_PAYMENT" }
  | { type: "CONFIRM_PAYMENT" }
  | { type: "SEND_COMMAND" }
  | { type: "CONFIRM_RUNNING" }
  | { type: "COMPLETE" }
  | { type: "REQUIRE_RECOVERY" }
  | { type: "CANCEL" };

const transitions: Record<
  SessionState,
  Partial<Record<SessionEvent["type"], SessionState>>
> = {
  DRAFT: { SELECT_MACHINE: "MACHINE_SELECTED", CANCEL: "CANCELLED" },
  MACHINE_SELECTED: {
    SELECT_PROGRAM: "PROGRAM_SELECTED",
    CANCEL: "CANCELLED",
  },
  PROGRAM_SELECTED: {
    START_PAYMENT: "PAYMENT_IN_PROGRESS",
    CANCEL: "CANCELLED",
  },
  PAYMENT_IN_PROGRESS: {
    CONFIRM_PAYMENT: "PAYMENT_CONFIRMED",
    REQUIRE_RECOVERY: "RECOVERY_REQUIRED",
    CANCEL: "CANCELLED",
  },
  PAYMENT_CONFIRMED: {
    SEND_COMMAND: "COMMAND_IN_PROGRESS",
    REQUIRE_RECOVERY: "RECOVERY_REQUIRED",
  },
  COMMAND_IN_PROGRESS: {
    CONFIRM_RUNNING: "ACTIVE",
    REQUIRE_RECOVERY: "RECOVERY_REQUIRED",
  },
  ACTIVE: { COMPLETE: "COMPLETED", REQUIRE_RECOVERY: "RECOVERY_REQUIRED" },
  COMPLETED: {},
  RECOVERY_REQUIRED: { CONFIRM_RUNNING: "ACTIVE", CANCEL: "CANCELLED" },
  CANCELLED: {},
};

export function reduceSession(
  state: SessionState,
  event: SessionEvent,
): SessionState {
  return transitions[state][event.type] ?? state;
}
