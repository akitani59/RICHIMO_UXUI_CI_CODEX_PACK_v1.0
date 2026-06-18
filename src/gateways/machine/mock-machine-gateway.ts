import {
  machineCommandSchema,
  type MachineCommand,
  type MachineCommandResult,
  type MachineSnapshot,
} from "@/domain/machine/contracts";
import type { MachineGateway } from "./machine-gateway";

export class MockMachineGateway implements MachineGateway {
  private readonly machines = new Map<string, MachineSnapshot>();
  private readonly commandsById = new Map<string, MachineCommandResult>();
  private readonly commandIdByIdempotencyKey = new Map<string, string>();

  constructor(seed: readonly MachineSnapshot[]) {
    seed.forEach((machine) => this.machines.set(machine.machineId, machine));
  }

  async getMachine(machineId: string) {
    const machine = this.machines.get(machineId);
    if (!machine) throw new Error("MACHINE_NOT_FOUND");
    return machine;
  }

  async listMachines(branchId: string) {
    return [...this.machines.values()].filter(
      (machine) => machine.branchId === branchId,
    );
  }

  async submitCommand(input: MachineCommand) {
    const command = machineCommandSchema.parse(input);
    const existingCommandId = this.commandIdByIdempotencyKey.get(
      command.idempotencyKey,
    );
    if (existingCommandId) return this.getCommand(existingCommandId);

    const machine = await this.getMachine(command.machineId);
    const result: MachineCommandResult =
      machine.state === command.expectedMachineState
        ? {
            commandId: command.commandId,
            status: "ACCEPTED",
            recordedAt: command.requestedAt,
            machineSnapshot: machine,
          }
        : {
            commandId: command.commandId,
            status: "RECONCILIATION_REQUIRED",
            recordedAt: command.requestedAt,
            machineSnapshot: machine,
            errorCode: "EXPECTED_STATE_MISMATCH",
          };

    this.commandsById.set(command.commandId, result);
    this.commandIdByIdempotencyKey.set(
      command.idempotencyKey,
      command.commandId,
    );
    return result;
  }

  async getCommand(commandId: string) {
    const command = this.commandsById.get(commandId);
    if (!command) throw new Error("COMMAND_NOT_FOUND");
    return command;
  }
}
