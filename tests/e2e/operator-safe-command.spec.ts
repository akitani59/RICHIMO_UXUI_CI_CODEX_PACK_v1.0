import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1440, height: 900 } });

test("operator role blocks unauthorized reset", async ({ page }) => {
  await page.goto("/operator/login");
  await page.evaluate(() => {
    sessionStorage.clear();
    localStorage.removeItem("richimo.operator.audit.v1");
  });
  await page.reload();

  await page.getByLabel("PIN").fill("1234");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();
  await page.goto("/operator/machines/washer-04");
  await page.getByLabel("Command").selectOption("RESET");
  await page.getByLabel("Reason code").selectOption("MAINTENANCE_CHECK");
  await page.getByLabel("Note").fill("ตรวจสอบหลังลูกค้าแจ้งปัญหา");
  await page
    .getByRole("button", { name: "ยืนยันคำสั่งและบันทึกเหตุผล" })
    .click();
  await page.getByRole("button", { name: "ส่งคำสั่ง" }).click();

  await expect(page.getByText("ไม่อนุญาต: ROLE_NOT_ALLOWED")).toBeVisible();
  await expect(page.getByText("op-reset")).not.toBeVisible();
});

test("manager command creates an audit record through the gateway", async ({
  page,
}) => {
  await page.goto("/operator/login");
  await page.evaluate(() => {
    sessionStorage.clear();
    localStorage.removeItem("richimo.operator.audit.v1");
  });
  await page.reload();

  await page.getByLabel("PIN").fill("9999");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();
  await page.goto("/operator/machines/washer-04");
  await page.getByLabel("Command").selectOption("RESET");
  await page.getByLabel("Reason code").selectOption("MAINTENANCE_CHECK");
  await page.getByLabel("Note").fill("รอบตรวจซ่อมตาม SOP");
  await page
    .getByRole("button", { name: "ยืนยันคำสั่งและบันทึกเหตุผล" })
    .click();
  await page.getByRole("button", { name: "ส่งคำสั่ง" }).click();

  await expect(page.getByText(/Command op-reset/)).toBeVisible();
  await expect(page.getByRole("cell", { name: "washer-04" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "RESET", exact: true })).toBeVisible();
  await expect(page.getByRole("cell", { name: "MAINTENANCE_CHECK" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "ACCEPTED" })).toBeVisible();
});
