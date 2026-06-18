import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1366, height: 768 } });

test("POS safely resets an inactive non-payment session", async ({ page }) => {
  await page.goto("/pos?timeout=2");
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await page
    .getByRole("button", { name: "แตะหน้าจอเพื่อเริ่มใช้บริการ" })
    .click();

  await expect(
    page.getByRole("heading", { name: /เลือกภาษา/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "แตะหน้าจอเพื่อเริ่มใช้บริการ" }),
  ).toBeVisible({ timeout: 5_000 });
});

test("POS paid-not-started recovery never asks for another payment", async ({
  page,
}) => {
  await page.goto("/pos?scenario=recovery");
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
  await page.getByRole("button", { name: /ซักมาตรฐาน/ }).click();
  await page.getByRole("button", { name: "ตรวจสอบรายการ" }).click();
  await page.getByRole("button", { name: "ไปหน้าชำระเงิน" }).click();
  await page.getByRole("button", { name: "จำลองชำระ QR สำเร็จ" }).click();

  await expect(
    page.getByRole("heading", {
      name: "เราได้รับเงินแล้ว แต่เครื่องยังไม่เริ่มทำงาน",
    }),
  ).toBeVisible({ timeout: 6_000 });
  await expect(page.getByText("กรุณาอย่าชำระเงินซ้ำ")).toBeVisible();
  await expect(page.getByText("RCM-POS-4821")).toBeVisible();
});
