import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("emits an action and exposes its accessible name", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>เริ่มใช้บริการ</Button>);

    await user.click(
      screen.getByRole("button", { name: "เริ่มใช้บริการ" }),
    );

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("blocks interaction and announces loading state", () => {
    render(<Button loading>กำลังตรวจสอบ</Button>);
    const button = screen.getByRole("button", { name: "กำลังตรวจสอบ" });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });
});
