import assert from "node:assert/strict";
import test from "node:test";

import { allowedFrameLink, frameLinks } from "../src/lib/frame-links.ts";

const links = frameLinks("https://play.sr.example");

test("opens listed pages, the support mailbox and the game's own credits file", () => {
  for (const url of [
    "https://help.hoshivel.com/faq",
    "https://hoshivel.com/zh-cn/usage-policy/",
    "https://creativecommons.org/licenses/by/4.0/",
    "mailto:support@hoshivel.com",
    "https://play.sr.example/audio/CREDITS.txt",
  ]) {
    assert.equal(allowedFrameLink(url, links), url);
  }
});

test("refuses every address that only looks listed", () => {
  for (const url of [
    "https://hoshivel.com.evil.example/",
    "https://hoshivel.com@evil.example/",
    "https://evil.example/https://hoshivel.com/",
    "http://hoshivel.com/",
    "https://play.sr.example/",
    "mailto:support@hoshivel.com.evil.example",
    "mailto:someone@hoshivel.com",
    "javascript:alert(1)",
    "/usage-policy/",
    "",
    undefined,
    { href: "https://hoshivel.com/" },
  ]) {
    assert.equal(allowedFrameLink(url, links), null, String(url));
  }
});
