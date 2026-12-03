import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";

const output = new URL("../out/", import.meta.url);
const html = await readFile(new URL("index.html", output), "utf8");

test("static export includes the portfolio and inquiry fields", () => {
  for (const text of ["Good websites", "personality.", "Fajitas y Salsas", "Alluring Images", "Matt McGinley Training", "The Satoshi Chronicles"]) {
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


test("export has the retro mark, accessible light control, and contrast-safe theme tokens", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(html, /aria-pressed="true" aria-label="Studio lights"/);
  assert.match(html, /href="\/mcg-mark\.svg#mcg-mark"/);
  await access(new URL("mcg-mark.svg", output));
  const luminance = (hex) => {
    const sRGB = hex.match(/[\da-f]{2}/gi).map(channel => parseInt(channel, 16) / 255);
    const lin = sRGB.map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return lin.reduce((sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i], 0);
  };
  for (const selector of [".studio", ".studio.night"]) {
    const block = css.split(selector + "{").find((s, i) => i > 0 && s.split("}")[0].includes("--wall:"));
    assert.ok(block, selector + " palette is missing");
    const tokens = Object.fromEntries([...block.split("}")[0].matchAll(/--([\w-]+):#([\da-f]{6})/gi)].map(([, key, value]) => [key, value]));
    for (const [text, surface] of [
      ["ink", "wall"], ["ink", "glow"], ["accent", "wall"], ["accent", "glow"],
      ["muted", "wall"], ["muted", "glow"], ["ink", "panel"], ["ink", "paper"],
      ["muted", "panel-2"], ["muted", "paper"], ["accent", "paper"],
      ["ink", "field"], ["muted", "field"], ["button-ink", "button"],
    ]) {
      const values = [luminance(tokens[text]), luminance(tokens[surface])].sort((a, b) => b - a);
      assert.ok((values[0] + .05) / (values[1] + .05) >= 4.5, selector + " " + text + " on " + surface);
    }
  }
});

test("project links use direct same-tab navigation and the four intended destinations", async () => {
  const source = await readFile(new URL("../app/projects.ts", import.meta.url), "utf8");
  const links = [...source.matchAll(/href: "([^"]+)"/g)].map(([, href]) => href);
  assert.deepEqual(links, [
    "https://demofajitas.netlify.app/",
    "https://alluringimagesdemo.netlify.app/",
    "https://mattmcginleytraining.netlify.app/",
    "https://thesatoshichronicles.netlify.app/",
  ]);
  const cta = html.match(/<a\b[^>]*>Explore the website[^<]*/)?.[0];
  assert.ok(cta, "Missing Explore the website link");
  assert.match(cta, /href="https:\/\/demofajitas\.netlify\.app\/"/);
  assert.doesNotMatch(cta, /target=/, "Explore needs to work without opening a new tab");
});
