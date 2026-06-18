import { describe, expect, it } from "vitest";
import { reduceSession } from "./state";

describe("session reducer", () => {
  it("keeps payment confirmation separate from machine running", () => {
    const paid = reduceSession("PAYMENT_IN_PROGRESS", {
      type: "CONFIRM_PAYMENT",
    });
    const commandPending = reduceSession(paid, { type: "SEND_COMMAND" });

    expect(paid).toBe("PAYMENT_CONFIRMED");
    expect(commandPending).toBe("COMMAND_IN_PROGRESS");
    expect(reduceSession(commandPending, { type: "CONFIRM_RUNNING" })).toBe(
      "ACTIVE",
    );
  });

  it("does not permit invalid transitions", () => {
    expect(reduceSession("DRAFT", { type: "CONFIRM_RUNNING" })).toBe("DRAFT");
  });
});
