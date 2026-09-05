import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";

const output = new URL("../out/", import.meta.url);
const html = await readFile(new URL("index.html", output), "utf8");

test("static export includes the portfolio and inquiry fields", () => {
  for (const text of ["Your business.", "Better online.", "Fajitas y Salsas", "Alluring Images", "Matt McGinley Training", "The Satoshi Chronicles"]) {
    assert.ok(html.includes(text), `Missing portfolio content: ${text}`);
  }
  for (const field of ["name", "email", "business", "website", "project", "message"]) {
    assert.ok(html.includes(`name="${field}"`), `Missing inquiry field: ${field}`);
  }
  assert.ok(html.includes("mailto:matthewmcginley@live.com"));
  assert.ok(html.includes("tel:+14846432219"));
  assert.ok(!html.includes('name="codex-preview"'));
});

test("all local images and exported scripts exist", async () => {
  const paths = [...html.matchAll(/(?:src|href)="(\/[^"?#]+)(?:[^" ]*)"/g)]
    .map(match => match[1])
    .filter(path => /\.(?:jpg|svg|js|css|woff2)$/.test(path));
  assert.ok(paths.length > 5);
  await Promise.all(paths.map(path => access(new URL(`.${path}`, output))));
});

test("all section links resolve within the exported page", () => {
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${id}"`), `Missing section: ${id}`);
  }
});
