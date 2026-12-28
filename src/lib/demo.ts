import type { Locale } from "@/i18n/ui";

const DEMO_LANG: Record<Locale, string> = {
  "zh-Hant": "zh-TW",
  "zh-CN": "zh-CN",
  en: "en",
  ja: "ja",
};

export function demoUrl(locale: Locale): string {
  return `https://demo.sr.hoshivel.com/?lang=${DEMO_LANG[locale]}`;
}
