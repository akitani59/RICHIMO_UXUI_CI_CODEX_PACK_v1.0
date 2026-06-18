import { expect, test } from "@playwright/test";

test("customer completes the mobile self-service flow", async ({ page }) => {
  await page.goto("/mobile");
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await expect(
    page.getByRole("heading", { name: "วันนี้ต้องการใช้บริการอะไรครับ" }),
  ).toBeVisible();
  await page.getByRole("link", { name: /สแกน QR ที่หน้าเครื่อง/ }).click();

  await page
    .getByRole("button", { name: "จำลองการสแกนเครื่อง 03" })
    .click();
  await expect(
    page.getByRole("heading", { name: "ยืนยันเครื่องที่ต้องการใช้" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "เลือกโปรแกรม" }).click();
  await page
    .getByRole("button", { name: /ซักน้ำอุ่น/ })
    .click();
  await page.getByRole("button", { name: "ตรวจสอบรายการ" }).click();

  await expect(
    page.getByRole("definition").filter({ hasText: "75 บาท" }).last(),
  ).toBeVisible();
  await page.getByRole("button", { name: "ไปหน้าชำระเงิน" }).click();
  await page
    .getByRole("button", { name: "จำลองการชำระเงินสำเร็จ" })
    .click();

  await expect(
    page.getByRole("heading", { name: "เครื่องเริ่มทำงานแล้ว" }),
  ).toBeVisible({ timeout: 8_000 });
  await page
    .getByRole("button", { name: "จำลองว่าซักเสร็จแล้ว" })
    .click();

  await expect(
    page.getByRole("heading", { name: "ขอบคุณที่ใช้บริการ RICHIMO" }),
  ).toBeVisible();
  await expect(
    page.getByRole("definition").filter({ hasText: "75 บาท" }).last(),
  ).toBeVisible();
  await expect(page.locator("body")).not.toHaveCSS("overflow-x", "scroll");
});
