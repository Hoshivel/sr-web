import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

const probe = read("../src/pages/debug/fullscreen.astro");
const robots = read("../public/robots.txt");

test("the probe stays out of the site: no layout, no index, no crawler", () => {
  // Not Layout.astro on purpose — no header, no reveal animation, no transformed
  // ancestor. The probe has to answer for the browser alone.
  assert.doesNotMatch(probe, /layouts\/Layout\.astro/);
  assert.match(probe, /<meta name="robots" content="noindex, nofollow" \/>/);
  assert.match(robots, /^Disallow: \/debug\/$/m);
});
