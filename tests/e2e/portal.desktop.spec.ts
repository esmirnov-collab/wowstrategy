import { stat } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("desktop: key strategy flows, filters and presentation controls", async ({ page }, testInfo) => {
  const browserErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Платформа полного цикла работы с influence-маркетингом/i })).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(10, 18, 32)");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1441);

  await page.goto("/economics");
  await expect(page.getByRole("heading", { name: /Экономика идёт сверху вниз/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Platform: published GMV, CM и нагрузка направления" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Слои считаются и управляются раздельно" })).toBeVisible();
  await expect(page.getByText("Adjusted GP", { exact: true })).toBeVisible();
  await expect(page.getByText("Требует утверждения финансов", { exact: true })).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1441);
  await page.screenshot({ path: testInfo.outputPath("financial-contract-desktop.png"), fullPage: true });

  await page.goto("/roadmap");
  await expect(page.getByRole("heading", { name: "Единый портфель инициатив" })).toBeVisible();
  await page.getByRole("button", { name: "Q3", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Контролируемый UGC-пилот" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Надёжное исполнение заявки" })).not.toBeVisible();
  await page.getByRole("button", { name: "UGC на платформе", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Контролируемый UGC-пилот" })).toBeVisible();
  await page.getByRole("button", { name: "Q4", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Решение о масштабировании UGC" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1441);
  await page.getByRole("button", { name: "Коммерческие модели", exact: true }).click();
  await page.getByRole("button", { name: "Q2", exact: true }).click();
  await page.getByRole("link", { name: "CM%" }).click();
  await expect(page).toHaveURL(/metric=cm-rate/);
  await expect(page.getByRole("heading", { name: "CM%" })).toBeVisible();

  await page.goto("/metric-tree?metric=fill-rate-items");
  await expect(page.getByRole("heading", { name: "Fill Rate по размещениям" })).toBeVisible();
  await page.getByText("Retention и Churn", { exact: true }).first().click();
  await expect(page).toHaveURL(/metric=retention/);
  await expect(page.getByRole("heading", { name: "Retention и Churn" })).toBeVisible();

  await page.goto("/metric-tree?metric=gp");
  await expect(page.getByRole("heading", { name: "Gross Profit" })).toBeVisible();
  await expect(page.getByText("GMV − выплаты Supply − эквайринг", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1441);

  await page.goto("/present?slide=2");
  await expect(page.getByRole("heading", { name: /Основная задача — перевести разовую кампанию/i })).toBeVisible();
  await expect(page.getByText("Расчётный LT", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Заметки" }).click();
  await expect(page.getByText("Заметки спикера", { exact: true })).toBeVisible();
  await expect(page.getByText("Вопрос для решения", { exact: true })).toBeVisible();
  await expect(page.getByText("Источники и ограничения", { exact: true })).toBeVisible();
  await page.keyboard.press("m");
  await expect(page.getByText("Маршрут защиты", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Инициативы и квартальные пути/i }).last().click();
  await expect(page).toHaveURL(/slide=8/);
  await expect(page.getByRole("heading", { name: /Каждая инициатива имеет драйвер/i })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1441);
  expect(browserErrors).toEqual([]);

  await page.screenshot({ path: testInfo.outputPath("presentation-desktop.png"), fullPage: true });
});

test("desktop: print export is generated for a critical table", async ({ page }, testInfo) => {
  await page.goto("/appendix");
  await expect(page.getByRole("heading", { name: /Определения, границы/i })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await page.screenshot({ path: testInfo.outputPath("appendix-print.png"), fullPage: true });
  const pdfPath = testInfo.outputPath("appendix-landscape.pdf");
  await page.pdf({ path: pdfPath, format: "A4", landscape: true, printBackground: true });
  expect((await stat(pdfPath)).size).toBeGreaterThan(10_000);
});
