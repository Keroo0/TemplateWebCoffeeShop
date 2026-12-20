import { test, expect } from "@playwright/test";
import { catalog, validate } from "../app/data";

test("catalog validation", () => {
  const items = catalog("id");
  expect(() => validate(items.filter((p) => p.category !== 2))).toThrow();
  expect(() => validate([...items, items[0]])).toThrow();
  expect(() =>
    validate([{ ...items[0], price: 0 }, ...items.slice(1)]),
  ).toThrow();
});
for (const width of [360, 768, 1440]) {
  test("layout " + width, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/id/menu",
      "/en/menu/es-kopi-susu-gula-aren",
      "/id/quiz",
      "/id/about",
      "/en/space",
      "/id/visit",
    ]) {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      if (path === "/") {
        await page
          .locator(".splash")
          .evaluate((img: HTMLImageElement) => img.decode());
        await page.screenshot({ path: info.outputPath("home.png") });
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path,
      ).toBeLessThanOrEqual(width);
    }
    expect(errors).toEqual([]);
  });
}
test("mobile navigation, filter, language and FAQ", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByText("☰").click();
  await page.locator(".mobile nav").getByText("Menu", { exact: true }).click();
  await page.getByRole("button", { name: "Kopi", exact: true }).click();
  await expect(page.locator(".card")).toHaveCount(4);
  await page.locator(".card").filter({ hasText: "Gula Aren" }).click();
  await expect(page.locator("main")).toContainText("Rp29.000");
  await page.locator("header").getByText("EN", { exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Iced Palm Sugar Latte");
  await expect(page.locator("main")).toContainText("IDR 29,000");
  await page.locator("main").getByText("Visit Us").click();
  await page.getByText("Any non-coffee drinks?").click();
  await expect(page.getByText(/Chai Latte/)).toBeVisible();
});
test("quiz respects category and skips", async ({ page }) => {
  await page.goto("/id/quiz");
  async function answer(name: string) {
    await page.getByLabel(name, { exact: true }).check();
    await page.getByRole("button", { name: /Lanjut|Lihat Hasil/ }).click();
  }
  await answer("Nonkopi");
  await answer("Dingin");
  await answer("Manis");
  await answer("Lembut");
  await expect(page.locator("h1")).toHaveText("Es Cokelat");
  await page.getByText("Ulangi Kuis").click();
  await answer("Keduanya");
  for (let i = 0; i < 3; i++) await page.getByText("Lewati").click();
  await expect(page.locator(".card")).toHaveCount(6);
});
test("no JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/en/menu");
  await page.locator(".card").first().click();
  await expect(page.locator("h1")).toHaveText("Americano");
  await page.locator("main").getByText("Visit Us").click();
  await expect(page.locator("#faq")).toContainText("Gading Serpong");
  await page.close();
});
