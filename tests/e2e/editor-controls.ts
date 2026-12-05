import { expect, type Locator, type Page } from "@playwright/test";

// Clicks the middle of `target`, a part of a card or row outside its link or button
// `control`, with the pointer. The control's ::after covers the card, so the click reaches
// the control, while locator.click() on the target would refuse: the overlay is on top.
export async function clickCard(page: Page, target: Locator, control: Locator) {
  await target.scrollIntoViewIfNeeded();
  const box = (await target.boundingBox())!;
  const own = (await control.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const inside = x >= own.x && x <= own.x + own.width && y >= own.y && y <= own.y + own.height;
  expect(inside, "The click lands outside the link or button").toBe(false);
  await page.mouse.click(x, y);
}

export async function openDetails(page: Page, title: string) {
  const summary = page.locator("summary").filter({ hasText: new RegExp(`^${title}$`) });
  if ((await summary.locator("..").getAttribute("open")) === null) await summary.click();
}

export async function openInspector(page: Page) {
  if (await page.getByRole("combobox", { name: "Choose a logical part" }).isVisible()) return;
  const desktop = page.getByRole("button", { name: "Toggle inspector panel", exact: true });
  if ((page.viewportSize()?.width ?? 1440) >= 1280) await desktop.click();
  else await page.getByRole("button", { name: "Inspector", exact: true }).click();
}
