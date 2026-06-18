import { describe, expect, it } from "vitest";
import { canIssueCommand, loginWithPin } from "./policy";

describe("operator policy", () => {
  it("maps mock PINs to roles", () => {
    expect(loginWithPin("1234")?.role).toBe("staff");
    expect(loginWithPin("9999")?.role).toBe("manager");
    expect(loginWithPin("0000")).toBeNull();
  });

  it("blocks staff from critical reset commands", () => {
    expect(canIssueCommand("staff", "RESET")).toBe(false);
    expect(canIssueCommand("manager", "RESET")).toBe(true);
  });
});
