"use client";

import {
  demoBranch,
  getMachine,
  getProgram,
} from "@/domain/branch/catalog";
import {
  createDraftSession,
  type CustomerSession,
} from "@/domain/customer/session";
import { reduceSession } from "@/domain/session/state";
import {
  loadCustomerSession,
  saveCustomerSession,
} from "./session-repository";

function getOrCreateSession() {
  return loadCustomerSession() ?? createDraftSession(demoBranch.id);
}

export function selectMachine(machineId: string) {
  const machine = getMachine(machineId);
  if (!machine) throw new Error("MACHINE_NOT_FOUND");
  if (machine.state !== "AVAILABLE") throw new Error("MACHINE_UNAVAILABLE");

  const session = getOrCreateSession();
  return saveCustomerSession({
    ...session,
    machineId,
    state: reduceSession(session.state, { type: "SELECT_MACHINE" }),
  });
}

export function selectProgram(programId: string) {
  const program = getProgram(programId);
  if (!program) throw new Error("PROGRAM_NOT_FOUND");

  const session = getOrCreateSession();
  if (!session.machineId) throw new Error("MACHINE_REQUIRED");

  return saveCustomerSession({
    ...session,
    programId,
    state: reduceSession(session.state, { type: "SELECT_PROGRAM" }),
  });
}

export function createPayment() {
  const session = getOrCreateSession();
  const program = getProgram(session.programId);
  if (!program) throw new Error("PROGRAM_REQUIRED");

  return saveCustomerSession({
    ...session,
    state: reduceSession(session.state, { type: "START_PAYMENT" }),
    payment: {
      transactionId: "txn-rch-20260616-4821",
      status: "AWAITING_PAYMENT",
      amount: program.price,
    },
  });
}

export async function confirmMockPayment() {
  const session = getOrCreateSession();
  if (!session.payment) throw new Error("PAYMENT_REQUIRED");

  await new Promise((resolve) => window.setTimeout(resolve, 700));
  const confirmedAt = new Date().toISOString();

  return saveCustomerSession({
    ...session,
    state: reduceSession(session.state, { type: "CONFIRM_PAYMENT" }),
    payment: {
      ...session.payment,
      status: "PAID",
      confirmedAt,
    },
  });
}

export function requestStartCommand() {
  const session = getOrCreateSession();
  if (session.payment?.status !== "PAID") throw new Error("PAYMENT_NOT_CONFIRMED");

  const requestedAt = new Date().toISOString();
  return saveCustomerSession({
    ...session,
    state: reduceSession(session.state, { type: "SEND_COMMAND" }),
    command: {
      commandId: "cmd-start-4821",
      status: "ACCEPTED",
      requestedAt,
    },
  });
}

export async function confirmMachineRunning(
  scenario: "success" | "recovery" = "success",
) {
  const session = getOrCreateSession();
  if (session.state !== "COMMAND_IN_PROGRESS") {
    throw new Error("COMMAND_NOT_IN_PROGRESS");
  }

  await new Promise((resolve) => window.setTimeout(resolve, 900));

  if (scenario === "recovery") {
    return saveCustomerSession({
      ...session,
      state: reduceSession(session.state, { type: "REQUIRE_RECOVERY" }),
      command: session.command
        ? { ...session.command, status: "TIMED_OUT" }
        : undefined,
      recoveryCode: "RCM-4821",
    });
  }

  const program = getProgram(session.programId);
  if (!program) throw new Error("PROGRAM_REQUIRED");
  const startedAt = new Date();
  const endsAt = new Date(
    startedAt.getTime() + program.durationMinutes * 60_000,
  );

  return saveCustomerSession({
    ...session,
    state: reduceSession(session.state, { type: "CONFIRM_RUNNING" }),
    command: session.command
      ? { ...session.command, status: "CONFIRMED" }
      : undefined,
    active: {
      startedAt: startedAt.toISOString(),
      endsAt: endsAt.toISOString(),
      remainingMinutes: program.durationMinutes,
    },
  });
}

export function completeSession() {
  const session = getOrCreateSession();
  const completed = {
    ...session,
    state: reduceSession(session.state, { type: "COMPLETE" }),
    active: session.active
      ? { ...session.active, remainingMinutes: 0 }
      : undefined,
    receipt: {
      receiptId: "receipt-rch-4821",
      issuedAt: new Date().toISOString(),
    },
  } satisfies CustomerSession;

  return saveCustomerSession(completed);
}
