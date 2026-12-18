import { mkdir } from "node:fs/promises";
import path from "node:path";
import readline from "node:readline/promises";
import { chromium } from "playwright-core";
import { shots } from "./shots.mjs";

const args = process.argv.slice(2);
const manual = args.includes("--manual");
const filters = args.filter((arg) => !arg.startsWith("--"));
const out = path.resolve("shots");
const ask = readline.createInterface({ input: process.stdin, output: process.stdout });

const wanted = (slug, name) =>
  !filters.length || filters.some((f) => f === slug || f === `${slug}/${name}`);

async function find(page, step) {
  const options = { name: step.click, exact: Boolean(step.exact) };
  if (step.role) return page.getByRole(step.role, options).first();
  const byRole = page.getByRole("button", options).or(page.getByRole("link", options)).first();
  if (await byRole.isVisible().catch(() => false)) return byRole;
  return page.getByText(step.click, { exact: Boolean(step.exact) }).first();
}

async function scrollTo(page, step) {
  const { scrollTo: text, offset = 0, heading } = step;
  const target = heading
    ? page.getByRole("heading", { name: text }).first()
    : page.getByText(text, { exact: false }).first();
  const touch = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
  await target.waitFor({ state: "attached", timeout: 20000 });
  await page.mouse.move(page.viewportSize().width / 2, page.viewportSize().height / 2);
  for (let i = 0; i < 400; i++) {
    const box = await target.evaluate((el) => el.getBoundingClientRect().top);
    const distance = box - offset;
    if (Math.abs(distance) < 4) break;
    const step = Math.sign(distance) * Math.min(Math.abs(distance), 240);
    const before = await page.evaluate(() => scrollY);
    if (touch) await page.evaluate((y) => window.scrollBy(0, y), step);
    else await page.mouse.wheel(0, step);
    await page.waitForTimeout(60);
    if (Math.abs(distance) < 240 && (await page.evaluate(() => scrollY)) === before) break;
  }
  await page.waitForTimeout(400);
}

async function run(page, step) {
  if (step.goto)
    await page.goto(step.goto, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
  if (step.wait) await page.waitForTimeout(step.wait);
  if (step.click) await (await find(page, step)).click({ timeout: 20000 });
  if (step.fill) {
    const field = page.locator(step.fill[0]).first();
    await field.fill(step.fill[1]);
  }
  if (step.scrollTo) await scrollTo(page, step);
  if (step.waitText)
    await page
      .getByText(step.waitText)
      .first()
      .waitFor({ timeout: step.timeout ?? 30000 });
  if (step.waitLink) {
    await page
      .getByRole("link", { name: step.waitLink })
      .first()
      .waitFor({ timeout: step.timeout ?? 30000 });
  }
  if (step.waitUrl) await page.waitForURL(step.waitUrl, { timeout: 60000 });
}

const browser = await chromium.launch({ channel: "chrome", headless: !manual });
const failed = [];

for (const [slug, list] of Object.entries(shots)) {
  for (const [name, shot] of Object.entries(list)) {
    if (!wanted(slug, name)) continue;
    const { width, height, scale = 2, mobile = false } = shot.size;
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: scale,
      isMobile: mobile,
      hasTouch: mobile,
      locale: "pl-PL",
      reducedMotion: "no-preference",
    });
    const page = await context.newPage();
    const file = path.join(out, slug, `${name}.png`);
    try {
      for (const step of shot.steps) await run(page, step);
      await page.evaluate(() => document.fonts.ready);
      await page.mouse.move(-10, -10).catch(() => {});
      if (manual) await ask.question(`${slug}/${name}: set it up in the window, then press Enter `);
      await mkdir(path.dirname(file), { recursive: true });
      await page.screenshot({ path: file, animations: "allow", caret: "hide" });
      console.log(`ok   ${slug}/${name}`);
    } catch (error) {
      failed.push(`${slug}/${name}`);
      console.log(`fail ${slug}/${name}: ${String(error.message).split("\n")[0]}`);
    }
    await context.close();
  }
}

await browser.close();
ask.close();
if (failed.length) {
  console.log(
    `\nFailed: ${failed.length}. Retry them by hand:\nnpm run shots -- --manual ${failed.join(" ")}`,
  );
}
