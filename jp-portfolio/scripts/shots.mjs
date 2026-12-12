import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const sites = [
  ["arc", "https://www.joinarc.com/"],
  ["arc-pricing", "https://www.joinarc.com/pricing"],
  ["arc-daca", "https://www.joinarc.com/daca"],
  ["arc-blog", "https://www.joinarc.com/blog"],
  ["f2", "https://f2.ai/"],
  ["armada", "https://www.armada.ai/"],
  ["bolt", "https://www.boltapp.com/"],
  ["kargo", "https://www.kargo.ai/"],
  ["vinci", "https://www.getvinci.ai/"],
  ["bay-alarm-medical", "https://www.bayalarmmedical.com/"],
  ["bioimaging-north-america", "https://www.bioimagingnorthamerica.org/"],
  ["sommet-industries", "https://sommetindustries.com/"],
  ["backlynx", "https://backlynx.ai/"],
  ["wordgulp", "https://wordgulp.com/"],
  ["wp-template-report", "https://chromewebstore.google.com/detail/wp-template-report-genera/kpfpomgllokecbkeicefbhnakpfpaacn"],
];

const only = process.argv.slice(2);
const queue = only.length ? sites.filter(([slug]) => only.includes(slug)) : sites;

const shoot = async (context, url, path, fullPage) => {
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(6000);
    await page.screenshot({ path, fullPage });
  } finally {
    await page.close();
  }
};

await mkdir("public/work", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const thumbs = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 0.8 });
const full = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });

for (const [slug, url] of queue) {
  try {
    await shoot(thumbs, url, `public/work/${slug}.png`, false);
    await shoot(full, url, `public/work/${slug}-full.png`, true);
    console.log(`ok   ${slug}`);
  } catch (err) {
    console.log(`fail ${slug}: ${err.message}`);
  }
}

await browser.close();