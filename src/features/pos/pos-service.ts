"use client";

import { getMachine, getProgram } from "@/domain/branch/catalog";
import type {
  PosLanguage,
  PosPaymentMethod,
  PosSession,
  PosStep,
} from "@/domain/pos/session";
import { loadPosSession, savePosSession } from "./pos-repository";

function update(step: PosStep, patch: Partial<PosSession> = {}) {
  return savePosSession({ ...loadPosSession(), ...patch, step });
}

export function beginPosSession() {
  return update("LANGUAGE");
}

export function choosePosLanguage(language: PosLanguage) {
  return update("SERVICE", { language });
}

export function choosePosService() {
  return update("MACHINE", { serviceId: "wash" });
}

export function choosePosMachine(machineId: string) {
  const machine = getMachine(machineId);
  if (!machine || machine.state !== "AVAILABLE") {
    throw new Error("MACHINE_UNAVAILABLE");
  }
  return update("PROGRAM", { machineId });
}

export function choosePosProgram(programId: string) {
  const program = getProgram(programId);
  if (!program) throw new Error("PROGRAM_NOT_FOUND");
  return update("REVIEW", { programId: program.id });
}

export function openPosPayment(method: PosPaymentMethod) {
  const session = loadPosSession();
  const program = getProgram(session.programId);
  if (!program) throw new Error("PROGRAM_REQUIRED");
  return update("PAYMENT", {
    paymentMethod: method,
    payment: {
      transactionId: "pos-txn-20260616-4821",
      status: "AWAITING_PAYMENT",
      amount: program.price,
      insertedAmount: method === "coin" ? 0 : undefined,
    },
  });
}

export function insertMockCoin(amount = 10) {
  const session = loadPosSession();
  if (!session.payment || session.paymentMethod !== "coin") {
    throw new Error("COIN_PAYMENT_REQUIRED");
  }
  const insertedAmount = Math.min(
    session.payment.amount,
    (session.payment.insertedAmount ?? 0) + amount,
  );
  return savePosSession({
    ...session,
    payment: { ...session.payment, insertedAmount },
  });
}

export async function confirmPosPayment() {
  const session = loadPosSession();
  if (!session.payment) throw new Error("PAYMENT_REQUIRED");
  if (
    session.paymentMethod === "coin" &&
    (session.payment.insertedAmount ?? 0) < session.payment.amount
  ) {
    throw new Error("COIN_AMOUNT_INCOMPLETE");
  }
  await new Promise((resolve) => window.setTimeout(resolve, 500));
  return update("PAYMENT_CONFIRMED", {
    payment: { ...session.payment, status: "PAID" },
  });
}

export function sendPosStartCommand() {
  const session = loadPosSession();
  if (session.payment?.status !== "PAID") throw new Error("PAYMENT_NOT_CONFIRMED");
  return update("COMMAND", {
    command: { commandId: "pos-start-command-4821", status: "ACCEPTED" },
  });
}

export async function confirmPosMachineRunning(
  scenario: "success" | "recovery" = "success",
) {
  const session = loadPosSession();
  if (session.step !== "COMMAND") throw new Error("COMMAND_REQUIRED");
  await new Promise((resolve) => window.setTimeout(resolve, 700));
  if (scenario === "recovery") {
    return update("RECOVERY", {
      command: session.command
        ? { ...session.command, status: "TIMED_OUT" }
        : undefined,
      recoveryCode: "RCM-POS-4821",
    });
  }
  return update("ACTIVE", {
    command: session.command
      ? { ...session.command, status: "CONFIRMED" }
      : undefined,
  });
}

export function finishPosSession() {
  return update("RECEIPT", { receiptCode: "RCH-4821" });
}
