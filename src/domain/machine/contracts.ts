import { z } from "zod";

export const machineStateSchema = z.enum([
  "UNKNOWN",
  "OFFLINE",
  "AVAILABLE",
  "RESERVED",
  "PAYMENT_PENDING",
  "PAID_NOT_STARTED",
  "START_REQUESTED",
  "START_ACCEPTED",
  "RUNNING",
  "PAUSED",
  "FINISHING",
  "COMPLETED",
  "DOOR_LOCKED",
  "DOOR_UNLOCKED",
  "MAINTENANCE",
  "ERROR",
  "OUT_OF_SERVICE",
]);

export type MachineState = z.infer<typeof machineStateSchema>;

export const machineCommandSchema = z.object({
  commandId: z.string().min(1),
  idempotencyKey: z.string().min(1),
  machineId: z.string().min(1),
  branchId: z.string().min(1),
  actor: z.object({
    type: z.enum(["customer", "pos", "operator", "system"]),
    id: z.string().min(1).optional(),
  }),
  action: z.enum(["START", "STOP", "PAUSE", "RESUME", "UNLOCK", "RESET"]),
  expectedMachineState: machineStateSchema,
  paymentTransactionId: z.string().min(1).optional(),
  reasonCode: z.string().min(1),
  requestedAt: z.string().datetime(),
});

export type MachineCommand = z.infer<typeof machineCommandSchema>;

export type MachineSnapshot = {
  machineId: string;
  branchId: string;
  state: MachineState;
  observedAt: string;
  lastEventId?: string;
  errorCode?: string;
};

export type MachineCommandStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "TIMED_OUT"
  | "CONFIRMED"
  | "RECONCILIATION_REQUIRED";

export type MachineCommandResult = {
  commandId: string;
  status: MachineCommandStatus;
  recordedAt: string;
  machineSnapshot?: MachineSnapshot;
  errorCode?: string;
};
