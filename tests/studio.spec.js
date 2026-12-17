import { test, expect } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`editorial chapters keep the blush palette and show one chapter at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#chapters");
    const nav = page.getByRole("navigation", {
      name: "Choose a portfolio chapter",
    });
    await expect(page.locator(".portfolio-studio")).toHaveCSS(
      "background-color",
      "rgb(245, 218, 227)",
    );
    await expect(
      page.locator(".connected-road, .personal-drawer, .project-fan"),
    ).toHaveCount(0);
    await expect(page.getByRole("tab")).toHaveCount(5);
    for (const name of [/Events I hosted/, /Projects/]) {
      await nav.getByRole("link", { name }).click();
      await expect(nav.getByRole("link", { name })).toHaveAttribute(
        "aria-current",
        "location",
      );
      await expect(page.locator("#projects, #hosted-events")).toHaveCount(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
  });
}

test("workspace tabs support arrow keys and display the matching real project", async ({
  page,
}) => {
  await page.goto("/#projects");
  const tabs = page.getByRole("tab");
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName(/Pocki/);
  await expect(page.locator(".workspace-screenshot img")).toHaveAttribute(
    "src",
    /pocki.png/,
  );
  await page.keyboard.press("End");
  await expect(tabs.last()).toBeFocused();
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName(/Clippit/);
  await expect(
    page.getByRole("link", { name: /Clippit on GitHub/ }),
  ).toHaveAttribute("href", /clippit$/);
  await expect(
    page.getByRole("link", { name: /Clippit on GitHub/ }),
  ).toContainText("View repository");
  await page.keyboard.press("ArrowRight");
  await expect(tabs.first()).toBeFocused();
  await expect(page.locator(".workspace-screenshot img")).toHaveAttribute(
    "src",
    /meraward.png/,
  );
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.last()).toBeFocused();
  await page.keyboard.press("Home");
  await expect(tabs.first()).toBeFocused();
});

test("Sunbeam facts and personal memories are visible without scroll gates", async ({
  page,
}) => {
  await page.goto("/#hosted-events");
  await expect(page.locator(".sunbeam-story")).toContainText("40");
  await expect(page.locator(".sunbeam-story")).toContainText("cities");
  await expect(page.locator(".sunbeam-story")).toContainText(
    "Main organizer · Bengaluru",
  );
  await expect(page.locator(".sunbeam-memory")).toContainText("1.5 months");
  await expect(page.locator(".sunbeam-memory")).not.toHaveAttribute("inert");
  await expect(page.locator(".sunbeam-moment")).toHaveCount(0);
  await expect(page.locator(".event-photo")).toHaveCount(6);
  await page.locator(".event-photo").first().focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("dialog", { name: "Event photo gallery" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".event-photo").first()).toBeFocused();
});

test("small screen and unavailable fonts keep events and projects usable with reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/fonts.googleapis.com/**", (route) => route.abort());
  await page.goto("/#hosted-events");
  await expect(page.locator(".sunbeam-memory")).toBeVisible();
  await expect(page.locator(".tinyfish-memory")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page
    .getByRole("navigation", { name: "Choose a portfolio chapter" })
    .getByRole("link", { name: /Projects/ })
    .click();
  for (const tab of await page.getByRole("tab").all()) {
    await tab.click();
    await expect(page.locator(".studio-project-page")).toHaveCSS(
      "animation-name",
      "none",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  }
});
