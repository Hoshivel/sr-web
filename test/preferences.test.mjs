import assert from "node:assert/strict";
import test from "node:test";

import { readFileSync } from "node:fs";
import {
  CONSENT_ESSENTIAL,
  CONSENT_PREFERENCES,
  LANG_PROMPT_DISMISSED_KEY,
  detectBrowserLanguage,
  dismissLanguagePrompt,
  globalLanguageForLocale,
  hasSavedLanguagePreference,
  isLanguagePromptDismissed,
  matchBrowserLanguage,
  normalizeGlobalLanguage,
  parseCookie,
  preferenceCookieDomain,
  suggestedDeviceLanguage,
} from "../src/lib/preferences.ts";

test("normalizes the locale vocabularies used by the public sites", () => {
  assert.equal(globalLanguageForLocale("zh-Hant"), "zh-TW");
  assert.equal(normalizeGlobalLanguage("zh-Hans"), "zh-CN");
  assert.equal(normalizeGlobalLanguage("en"), "en");
  assert.equal(normalizeGlobalLanguage("de"), null);
  for (const key of ["constructor", "toString", "__proto__", "valueOf", "hasOwnProperty"]) {
    assert.equal(normalizeGlobalLanguage(key), null);
    assert.equal(globalLanguageForLocale(key), "zh-TW");
  }
});

test("parses preference cookies and rejects malformed encoding", () => {
  assert.equal(parseCookie("a=1; hoshi_lang=ja", "hoshi_lang"), "ja");
  assert.equal(parseCookie("token=a%3Db", "token"), "a=b");
  assert.equal(parseCookie("hoshi_lang=%E0%A4%A", "hoshi_lang"), null);
});

test("shares preferences only within the Hoshivel parent domain", () => {
  assert.equal(preferenceCookieDomain("sr.hoshivel.com"), "hoshivel.com");
  assert.equal(preferenceCookieDomain("play.sr.hoshivel.com."), "hoshivel.com");
  assert.equal(preferenceCookieDomain("not-hoshivel.com"), null);
  assert.equal(preferenceCookieDomain("localhost"), null);
});

test("matches browser BCP-47 languages following Hoshi ID rules", () => {
  assert.equal(matchBrowserLanguage(["zh-CN", "en-US"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh_CN"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh-Hans-CN"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh-SG"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh-MY"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh-HK"]), "zh-TW");
  assert.equal(matchBrowserLanguage(["zh-Hant-TW"]), "zh-TW");
  assert.equal(matchBrowserLanguage(["zh-Hans-TW"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh-Hans-HK"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh-Hant-SG"]), "zh-TW");
  assert.equal(matchBrowserLanguage(["zh-x-mytag"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh-x-mytag", "zh-TW"]), "zh-TW");
  assert.equal(matchBrowserLanguage(["zh", "zh-TW"]), "zh-TW");
  assert.equal(matchBrowserLanguage(["zh", "zh-CN"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["zh"]), "zh-CN");
  assert.equal(matchBrowserLanguage(["fr-FR", "ja-JP"]), "ja");
  assert.equal(matchBrowserLanguage(["de-DE", "en-GB"]), "en");
  assert.equal(matchBrowserLanguage(["fr-FR", "ko-KR"]), null);
  assert.equal(detectBrowserLanguage({ languages: [], language: "zh-CN" }), "zh-CN");
  assert.equal(detectBrowserLanguage({ languages: ["en-US"], language: "zh-TW" }), "en");
  assert.equal(detectBrowserLanguage(null), null);
});

test("detects whether a visitor already saved a language preference", () => {
  assert.equal(hasSavedLanguagePreference(""), false);
  assert.equal(
    hasSavedLanguagePreference(`hoshi_cookie_consent=${CONSENT_PREFERENCES}; hoshi_lang=ja`),
    true,
  );
  assert.equal(hasSavedLanguagePreference("hoshi_lang=en"), false);
  assert.equal(
    hasSavedLanguagePreference(`hoshi_cookie_consent=${CONSENT_ESSENTIAL}; hoshi_lang=en`),
    false,
  );
  assert.equal(
    hasSavedLanguagePreference(`hoshi_cookie_consent=${CONSENT_PREFERENCES}; hoshi_lang=fr`),
    false,
  );
  assert.equal(
    hasSavedLanguagePreference(`hoshi_cookie_consent=${CONSENT_PREFERENCES}; hoshi_lang=constructor`),
    false,
  );
});

test("suggests switching only on first visit when device language differs from page language", () => {
  assert.equal(
    suggestedDeviceLanguage({
      currentLanguage: "zh-TW",
      browserLanguage: "en",
      hasSavedPreference: false,
      dismissed: false,
    }),
    "en",
  );
  assert.equal(
    suggestedDeviceLanguage({
      currentLanguage: "en",
      browserLanguage: "zh-TW",
      hasSavedPreference: false,
      dismissed: false,
    }),
    "zh-TW",
  );
  assert.equal(
    suggestedDeviceLanguage({
      currentLanguage: "zh-TW",
      browserLanguage: "zh-TW",
      hasSavedPreference: false,
      dismissed: false,
    }),
    null,
  );
  assert.equal(
    suggestedDeviceLanguage({
      currentLanguage: "zh-TW",
      browserLanguage: null,
      hasSavedPreference: false,
      dismissed: false,
    }),
    null,
  );
  assert.equal(
    suggestedDeviceLanguage({
      currentLanguage: "zh-TW",
      browserLanguage: "ja",
      hasSavedPreference: true,
      dismissed: false,
    }),
    null,
  );
  assert.equal(
    suggestedDeviceLanguage({
      currentLanguage: "zh-TW",
      browserLanguage: "ja",
      hasSavedPreference: false,
      dismissed: true,
    }),
    null,
  );
});

test("persists language prompt dismissal per session and tolerates blocked storage", () => {
  const store = new Map();
  const storage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
  assert.equal(isLanguagePromptDismissed(storage), false);
  dismissLanguagePrompt(storage);
  assert.equal(store.get(LANG_PROMPT_DISMISSED_KEY), "1");
  assert.equal(isLanguagePromptDismissed(storage), true);

  const throwing = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };
  assert.equal(isLanguagePromptDismissed(throwing), false);
  assert.doesNotThrow(() => dismissLanguagePrompt(throwing));
});

test("CookiePreferences does not auto-open the card on first visit", () => {
  const source = readFileSync(
    new URL("../src/components/CookiePreferences.astro", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(source, /panel\.open\s*=\s*readConsent\(\)\s*===\s*null/);
  assert.match(source, /panel\.open\s*=\s*false/);
});

test("acceptConsentOnly clears orphaned hoshi_lang when consent was absent", async () => {
  const { acceptConsentOnly } = await import("../src/lib/preferences.ts");
  const prevDoc = globalThis.document;
  const prevLoc = globalThis.location;
  const store = new Map();
  Object.defineProperty(globalThis, "location", {
    configurable: true,
    value: { hostname: "localhost", protocol: "http:" },
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      get cookie() {
        return [...store.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
      },
      set cookie(raw) {
        const [pair, ...attrs] = String(raw).split(";").map((s) => s.trim());
        const eq = pair.indexOf("=");
        if (eq < 0) return;
        const name = pair.slice(0, eq);
        const value = pair.slice(eq + 1);
        const zero = attrs.some((a) => a.toLowerCase() === "max-age=0");
        if (zero) store.delete(name);
        else store.set(name, value);
      },
    },
  });
  try {
    store.set("hoshi_lang", "ja");
    acceptConsentOnly();
    assert.equal(store.get("hoshi_cookie_consent"), CONSENT_PREFERENCES);
    assert.equal(store.has("hoshi_lang"), false);

    store.set("hoshi_lang", "en");
    acceptConsentOnly();
    assert.equal(store.get("hoshi_lang"), "en");
  } finally {
    if (prevDoc === undefined) delete globalThis.document;
    else Object.defineProperty(globalThis, "document", { configurable: true, value: prevDoc });
    if (prevLoc === undefined) delete globalThis.location;
    else Object.defineProperty(globalThis, "location", { configurable: true, value: prevLoc });
  }
});
