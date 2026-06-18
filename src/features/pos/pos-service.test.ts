import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  beginPosSession,
  choosePosLanguage,
  choosePosMachine,
  choosePosProgram,
  choosePosService,
  confirmPosMachineRunning,
  confirmPosPayment,
  insertMockCoin,
  openPosPayment,
  sendPosStartCommand,
} from "./pos-service";
import { loadPosSession, resetPosSession } from "./pos-repository";

describe("POS service", () => {
  beforeEach(() => {
    sessionStorage.clear();
    resetPosSession();
    vi.useFakeTimers();
  });

  afterEach(() => vi.useRealTimers());

  function reachReview() {
    beginPosSession();
    choosePosLanguage("th");
    choosePosService();
    choosePosMachine("washer-03");
    choosePosProgram("standard");
  }

  it("requires full coin amount before payment confirmation", async () => {
    reachReview();
    openPosPayment("coin");
    insertMockCoin(10);

    await expect(confirmPosPayment()).rejects.toThrow("COIN_AMOUNT_INCOMPLETE");
    expect(loadPosSession().payment?.status).toBe("AWAITING_PAYMENT");
  });

  it("keeps paid, command accepted, and running as separate states", async () => {
    reachReview();
    openPosPayment("qr");
    const paid = confirmPosPayment();
    await vi.runAllTimersAsync();
    await paid;
    expect(loadPosSession().step).toBe("PAYMENT_CONFIRMED");

    sendPosStartCommand();
    expect(loadPosSession().step).toBe("COMMAND");

    const running = confirmPosMachineRunning("success");
    await vi.runAllTimersAsync();
    await running;
    expect(loadPosSession().step).toBe("ACTIVE");
  });

  it("preserves paid state in recovery", async () => {
    reachReview();
    openPosPayment("qr");
    const paid = confirmPosPayment();
    await vi.runAllTimersAsync();
    await paid;
    sendPosStartCommand();
    const recovery = confirmPosMachineRunning("recovery");
    await vi.runAllTimersAsync();
    await recovery;

    expect(loadPosSession()).toMatchObject({
      step: "RECOVERY",
      payment: { status: "PAID", amount: 60 },
      command: { status: "TIMED_OUT" },
      recoveryCode: "RCM-POS-4821",
    });
  });
});
