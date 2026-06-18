import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1920, height: 1080 } });

test("POS completes QR payment and clears the public session", async ({ page }) => {
  await page.goto("/pos");
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();

  await page
    .getByRole("button", { name: "แตะหน้าจอเพื่อเริ่มใช้บริการ" })
    .click();
  await page
    .getByRole("heading", { name: /เลือกภาษา/ })
    .locator("..")
    .getByRole("button", { name: "ไทย", exact: true })
    .click();
  await page.getByRole("button", { name: /ซักผ้า/ }).click();
  await page.getByRole("button", { name: "เลือกเครื่อง 03" }).click();
  await page.getByRole("button", { name: /ซักน้ำอุ่น/ }).click();
  await page.getByRole("button", { name: "ตรวจสอบรายการ" }).click();
  await page.getByRole("button", { name: "เลือก QR PromptPay" }).click();
  await page.getByRole("button", { name: "ไปหน้าชำระเงิน" }).click();

  await expect(
    page.getByRole("heading", { name: "กำลังรอการชำระเงิน" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "จำลองชำระ QR สำเร็จ" }).click();
  await expect(
    page.getByRole("heading", { name: "ชำระเงินสำเร็จ" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "เครื่องตอบรับคำสั่งแล้ว" }),
  ).toBeVisible({ timeout: 5_000 });
  await expect(
    page.getByRole("heading", { name: "เครื่องเริ่มทำงานแล้ว" }),
  ).toBeVisible({ timeout: 5_000 });
  await expect(
    page.getByRole("heading", { name: "เริ่มเครื่องเรียบร้อย" }),
  ).toBeVisible({ timeout: 5_000 });

  await page
    .getByRole("button", { name: "เสร็จสิ้นและล้างข้อมูล" })
    .click();
  await expect(
    page.getByRole("button", { name: "แตะหน้าจอเพื่อเริ่มใช้บริการ" }),
  ).toBeVisible();
  const storedStep = await page.evaluate(() => {
    const raw = sessionStorage.getItem("richimo.pos.session.v1");
    return raw ? JSON.parse(raw).step : null;
  });
  expect(storedStep).toBe("ATTRACT");
});
