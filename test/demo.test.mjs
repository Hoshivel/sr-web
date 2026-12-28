import assert from "node:assert/strict";
import test from "node:test";

import { demoUrl } from "../src/lib/demo.ts";

test("demoUrl maps each site locale to the standalone offline demo", () => {
  assert.equal(demoUrl("zh-Hant"), "https://demo.sr.hoshivel.com/?lang=zh-TW");
  assert.equal(demoUrl("zh-CN"), "https://demo.sr.hoshivel.com/?lang=zh-CN");
  assert.equal(demoUrl("en"), "https://demo.sr.hoshivel.com/?lang=en");
  assert.equal(demoUrl("ja"), "https://demo.sr.hoshivel.com/?lang=ja");
});
