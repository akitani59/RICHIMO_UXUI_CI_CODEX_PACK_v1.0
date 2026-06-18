import { describe, expect, it } from "vitest";
import {
  demoBranch,
  getEnabledServices,
  getProgram,
} from "./catalog";

describe("branch catalog", () => {
  it("shows only services enabled by branch capabilities", () => {
    const services = getEnabledServices(demoBranch.capabilities);

    expect(services.map((service) => service.id)).toEqual(["wash", "dry"]);
    expect(services.some((service) => service.id === "water")).toBe(false);
  });

  it("keeps program price and duration in domain data", () => {
    expect(getProgram("warm")).toMatchObject({
      price: 75,
      durationMinutes: 42,
    });
  });
});
