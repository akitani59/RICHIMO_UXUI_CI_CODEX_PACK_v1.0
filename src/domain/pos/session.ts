import type { ProgramDefinition } from "@/domain/branch/catalog";
import type { MachineCommandStatus } from "@/domain/machine/contracts";

export type PosLanguage = "th" | "en" | "zh";
export type PosPaymentMethod = "qr" | "coin";
export type PosStep =
  | "ATTRACT"
  | "LANGUAGE"
  | "SERVICE"
  | "MACHINE"
  | "PROGRAM"
  | "REVIEW"
  | "PAYMENT"
  | "PAYMENT_CONFIRMED"
  | "COMMAND"
  | "ACTIVE"
  | "RECEIPT"
  | "RECOVERY";

export type PosSession = {
  sessionId: string;
  step: PosStep;
  language: PosLanguage;
  serviceId?: "wash";
  machineId?: string;
  programId?: ProgramDefinition["id"];
  paymentMethod?: PosPaymentMethod;
  payment?: {
    transactionId: string;
    status: "AWAITING_PAYMENT" | "PAID";
    amount: number;
    insertedAmount?: number;
  };
  command?: {
    commandId: string;
    status: MachineCommandStatus;
  };
  recoveryCode?: string;
  receiptCode?: string;
  lastActivityAt: number;
};

export const posSessionId = "pos-session-4821";

export function createPosSession(now = Date.now()): PosSession {
  return {
    sessionId: posSessionId,
    step: "ATTRACT",
    language: "th",
    lastActivityAt: now,
  };
}
