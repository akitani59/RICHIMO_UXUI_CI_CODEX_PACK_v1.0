import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  completeSession,
  confirmMachineRunning,
  confirmMockPayment,
  createPayment,
  requestStartCommand,
  selectMachine,
  selectProgram,
} from "./customer-service";
import { clearCustomerSession, loadCustomerSession } from "./session-repository";

describe("customer service flow", () => {
  beforeEach(() => {
    clearCustomerSession();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not mark a paid session active until machine running is confirmed", async () => {
    selectMachine("washer-03");
    selectProgram("standard");
    createPayment();

    const paymentPromise = confirmMockPayment();
    await vi.runAllTimersAsync();
    await paymentPromise;
    expect(loadCustomerSession()?.state).toBe("PAYMENT_CONFIRMED");

    requestStartCommand();
    expect(loadCustomerSession()?.state).toBe("COMMAND_IN_PROGRESS");

    const runningPromise = confirmMachineRunning();
    await vi.runAllTimersAsync();
    await runningPromise;
    expect(loadCustomerSession()?.state).toBe("ACTIVE");
  });

  it("creates a receipt matching the paid amount", async () => {
    selectMachine("washer-03");
    selectProgram("warm");
    createPayment();
    const paymentPromise = confirmMockPayment();
    await vi.runAllTimersAsync();
    await paymentPromise;
    requestStartCommand();
    const runningPromise = confirmMachineRunning();
    await vi.runAllTimersAsync();
    await runningPromise;
    completeSession();

    expect(loadCustomerSession()).toMatchObject({
      state: "COMPLETED",
      payment: { amount: 75, status: "PAID" },
      receipt: { receiptId: "receipt-rch-4821" },
    });
  });

  it("enters recovery without charging again when telemetry times out", async () => {
    selectMachine("washer-03");
    selectProgram("standard");
    createPayment();
    const paymentPromise = confirmMockPayment();
    await vi.runAllTimersAsync();
    await paymentPromise;
    requestStartCommand();
    const recoveryPromise = confirmMachineRunning("recovery");
    await vi.runAllTimersAsync();
    await recoveryPromise;

    expect(loadCustomerSession()).toMatchObject({
      state: "RECOVERY_REQUIRED",
      payment: { amount: 60, status: "PAID" },
      command: { status: "TIMED_OUT" },
      recoveryCode: "RCM-4821",
    });
  });
});
