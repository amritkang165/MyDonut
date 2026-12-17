import { test, expect } from "@playwright/test";

for (const width of [1200, 390, 320]) {
  test(`Amrit's illustrated story and work directory at ${width}px`, async ({
    page,
    request,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: "Amrit — back to introduction" }),
    ).toBeVisible();
    await page.mouse.wheel(0, 1400);
    await page.waitForTimeout(350);
    if (width >= 768)
      await expect(page.locator("#brain [data-shown]").first()).toBeAttached();
    await page
      .getByRole("button", { name: "Team projects", exact: true })
      .click();
    await expect(page.locator("#work article")).toHaveCount(2);
    const route = page.waitForURL("**/work/");
    await page.getByRole("button", { name: /explore all work/ }).click();
    await route;
    await page
      .getByRole("button", { name: "Personal projects", exact: true })
      .click();
    await expect(
      page.getByText("Pocki", { exact: true }).first(),
    ).toBeVisible();
    await expect(page.getByText("MERAWARD", { exact: true })).toHaveCount(0);
    const photos = await page
      .locator("img")
      .evaluateAll((imgs) => imgs.map((img) => img.src));
    for (const src of new Set(photos))
      expect((await request.get(src)).headers()["content-type"]).toContain(
        "image/",
      );
    expect(errors).toEqual([]);
  });
}
