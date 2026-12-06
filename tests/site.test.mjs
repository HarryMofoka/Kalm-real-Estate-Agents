import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const pages = ["index.html", "properties.html", "about.html", "sell.html", "valuation.html", "contact.html"];

test("data/properties.json contains valid listings across sale, rent, and commercial", () => {
  const listings = JSON.parse(fs.readFileSync(path.join(repoRoot, "data/properties.json"), "utf8"));
  assert.ok(Array.isArray(listings) && listings.length >= 6);
  const categories = new Set(listings.map((p) => p.category));
  assert.ok(categories.has("sale") && categories.has("rent") && categories.has("commercial"));
});

test("all 6 HTML pages have SEO metadata, pinned Lucide, no dead href=\"#\" links, and dialog ARIA", () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(repoRoot, page), "utf8");
    assert.ok(html.includes('meta name="description"'), `${page} missing meta description`);
    assert.equal(html.includes('href="#"'), false, `${page} still has placeholder href="#"`);
    assert.equal(html.includes("lucide@latest"), false, `${page} still uses unpinned lucide@latest`);
    assert.ok(html.includes('role="dialog"'), `${page} missing dialog role on nav-overlay`);
  }
});

test("js/main.js safely guards #loader and CSS fixes hero contrast & reduced-motion", () => {
  const js = fs.readFileSync(path.join(repoRoot, "js/main.js"), "utf8");
  const layoutCss = fs.readFileSync(path.join(repoRoot, "css/layout.css"), "utf8");
  const baseCss = fs.readFileSync(path.join(repoRoot, "css/base.css"), "utf8");

  assert.ok(js.includes("if (!loader)"));
  assert.equal(layoutCss.includes("mix-blend-mode: difference"), false);
  assert.ok(baseCss.includes("prefers-reduced-motion"));
});

test("SEO support files robots.txt, sitemap.xml, and 404.html exist", () => {
  assert.ok(fs.existsSync(path.join(repoRoot, "robots.txt")));
  assert.ok(fs.existsSync(path.join(repoRoot, "sitemap.xml")));
  assert.ok(fs.existsSync(path.join(repoRoot, "404.html")));
});
