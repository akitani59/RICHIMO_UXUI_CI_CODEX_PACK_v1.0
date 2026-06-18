import type { MachineCommand } from "@/domain/machine/contracts";

export type OperatorRole = "staff" | "manager" | "technician";

export type OperatorSession = {
  operatorId: string;
  name: string;
  role: OperatorRole;
};

export type AuditRecord = {
  auditId: string;
  commandId: string;
  machineId: string;
  action: MachineCommand["action"];
  actorId: string;
  role: OperatorRole;
  reasonCode: string;
  note?: string;
  status: string;
  createdAt: string;
};

const permissions: Record<OperatorRole, readonly MachineCommand["action"][]> = {
  staff: ["PAUSE", "RESUME"],
  manager: ["STOP", "PAUSE", "RESUME", "UNLOCK", "RESET"],
  technician: ["STOP", "PAUSE", "RESUME", "UNLOCK", "RESET"],
};

export function canIssueCommand(
  role: OperatorRole,
  action: MachineCommand["action"],
) {
  return permissions[role].includes(action);
}

export function loginWithPin(pin: string): OperatorSession | null {
  if (pin === "1234") {
    return { operatorId: "op-staff-01", name: "Staff Demo", role: "staff" };
  }

  if (pin === "9999") {
    return { operatorId: "op-manager-01", name: "Manager Demo", role: "manager" };
  }

  return null;
}
