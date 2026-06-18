"use client";

import { demoBranch, demoMachines } from "@/domain/branch/catalog";
import type { MachineCommand } from "@/domain/machine/contracts";
import {
  canIssueCommand,
  loginWithPin,
  type OperatorSession,
} from "@/domain/operator/policy";
import { MockMachineGateway } from "@/gateways/machine/mock-machine-gateway";
import {
  appendAuditRecord,
  saveOperatorSession,
} from "./operator-repository";

export function operatorLogin(pin: string) {
  const session = loginWithPin(pin);
  if (!session) throw new Error("INVALID_PIN");
  saveOperatorSession(session);
  return session;
}

export async function submitOperatorCommand({
  session,
  machineId,
  action,
  reasonCode,
  note,
}: {
  session: OperatorSession;
  machineId: string;
  action: MachineCommand["action"];
  reasonCode: string;
  note?: string;
}) {
  if (!canIssueCommand(session.role, action)) {
    throw new Error("ROLE_NOT_ALLOWED");
  }

  if (!reasonCode) throw new Error("REASON_REQUIRED");

  const gateway = new MockMachineGateway(demoMachines);
  const command: MachineCommand = {
    commandId: `op-${action.toLowerCase()}-${Date.now()}`,
    idempotencyKey: `operator-${machineId}-${action}-${reasonCode}`,
    machineId,
    branchId: demoBranch.id,
    actor: { type: "operator", id: session.operatorId },
    action,
    expectedMachineState: action === "RESET" ? "MAINTENANCE" : "AVAILABLE",
    reasonCode,
    requestedAt: new Date().toISOString(),
  };

  const result = await gateway.submitCommand(command);
  appendAuditRecord({
    auditId: `audit-${command.commandId}`,
    commandId: command.commandId,
    machineId,
    action,
    actorId: session.operatorId,
    role: session.role,
    reasonCode,
    note,
    status: result.status,
    createdAt: result.recordedAt,
  });

  return result;
}
