import { expect, test } from "@playwright/test";

test("mobile: no horizontal overflow and presentation notes remain available", async ({ page }, testInfo) => {
  for (const path of ["/", "/economics", "/roadmap", "/present?slide=7"]) {
    await page.goto(path);
    await expect(page.locator("body")).toBeVisible();
    const isWithinViewport = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    expect(isWithinViewport, `${path} has horizontal overflow`).toBeTruthy();
  }

  await page.goto("/present?slide=7");
  await expect(page.getByRole("heading", { name: /Fill Rate реализует созданный спрос/i })).toBeVisible();
  await page.getByRole("button", { name: "Заметки" }).click();
  await expect(page.getByText("Заметки спикера", { exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("presentation-mobile.png"), fullPage: true });
});
