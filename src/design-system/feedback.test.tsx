import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "./button";
import { ConfirmDialog } from "./feedback";

describe("ConfirmDialog", () => {
  it("opens with labelled confirmation content and can be dismissed", async () => {
    const user = userEvent.setup();
    render(
      <ConfirmDialog
        trigger={<Button>เปิดการยืนยัน</Button>}
        title="ยืนยันการหยุดเครื่อง"
        description="ต้องบันทึกเหตุผลก่อนดำเนินการ"
        confirmLabel="ยืนยัน"
        tone="danger"
      />,
    );

    await user.click(screen.getByRole("button", { name: "เปิดการยืนยัน" }));
    expect(
      screen.getByRole("dialog", { name: "ยืนยันการหยุดเครื่อง" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "ยกเลิก" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
