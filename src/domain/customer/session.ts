import type { MachineCommandStatus } from "@/domain/machine/contracts";
import type { SessionState } from "@/domain/session/state";

export type CustomerSession = {
  sessionId: string;
  branchId: string;
  machineId?: string;
  programId?: string;
  state: SessionState;
  payment?: {
    transactionId: string;
    status: "AWAITING_PAYMENT" | "PAID" | "FAILED";
    amount: number;
    confirmedAt?: string;
  };
  command?: {
    commandId: string;
    status: MachineCommandStatus;
    requestedAt: string;
  };
  active?: {
    startedAt: string;
    endsAt: string;
    remainingMinutes: number;
  };
  receipt?: {
    receiptId: string;
    issuedAt: string;
  };
  recoveryCode?: string;
};

export const demoSessionId = "session-richimo-4821";

export function createDraftSession(branchId: string): CustomerSession {
  return {
    sessionId: demoSessionId,
    branchId,
    state: "DRAFT",
  };
}
