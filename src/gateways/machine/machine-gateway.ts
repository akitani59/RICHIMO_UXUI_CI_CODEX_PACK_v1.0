import type {
  MachineCommand,
  MachineCommandResult,
  MachineSnapshot,
} from "@/domain/machine/contracts";

export interface MachineGateway {
  getMachine(machineId: string): Promise<MachineSnapshot>;
  listMachines(branchId: string): Promise<readonly MachineSnapshot[]>;
  submitCommand(command: MachineCommand): Promise<MachineCommandResult>;
  getCommand(commandId: string): Promise<MachineCommandResult>;
}
