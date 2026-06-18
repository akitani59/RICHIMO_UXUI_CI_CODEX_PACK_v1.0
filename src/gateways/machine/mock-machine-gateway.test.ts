import { describe, expect, it } from "vitest";
import type { MachineCommand, MachineSnapshot } from "@/domain/machine/contracts";
import { MockMachineGateway } from "./mock-machine-gateway";

const machine: MachineSnapshot = {
  machineId: "washer-03",
  branchId: "branch-demo",
  state: "AVAILABLE",
  observedAt: "2026-06-16T00:00:00.000Z",
};

const command: MachineCommand = {
  commandId: "command-001",
  idempotencyKey: "start-session-001",
  machineId: machine.machineId,
  branchId: machine.branchId,
  actor: { type: "pos" },
  action: "START",
  expectedMachineState: "AVAILABLE",
  paymentTransactionId: "payment-001",
  reasonCode: "PAID_SESSION_START",
  requestedAt: "2026-06-16T00:01:00.000Z",
};

describe("MockMachineGateway", () => {
  it("accepts a command without claiming the machine is running", async () => {
    const gateway = new MockMachineGateway([machine]);
    const result = await gateway.submitCommand(command);

    expect(result.status).toBe("ACCEPTED");
    expect(result.machineSnapshot?.state).toBe("AVAILABLE");
  });

  it("returns the first result for duplicate idempotency keys", async () => {
    const gateway = new MockMachineGateway([machine]);
    const first = await gateway.submitCommand(command);
    const duplicate = await gateway.submitCommand({
      ...command,
      commandId: "command-duplicate",
    });

    expect(duplicate).toEqual(first);
    expect(duplicate.commandId).toBe("command-001");
  });

  it("requires reconciliation when expected state differs", async () => {
    const gateway = new MockMachineGateway([machine]);
    const result = await gateway.submitCommand({
      ...command,
      commandId: "command-002",
      idempotencyKey: "start-session-002",
      expectedMachineState: "OFFLINE",
    });

    expect(result.status).toBe("RECONCILIATION_REQUIRED");
    expect(result.errorCode).toBe("EXPECTED_STATE_MISMATCH");
  });
});
