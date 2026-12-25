export const LANGUAGE_COOKIE = "hoshi_lang";
export const THEME_COOKIE = "hoshi_theme";
export const CONSENT_COOKIE = "hoshi_cookie_consent";

export const CONSENT_ESSENTIAL = "essential-v1";
export const CONSENT_PREFERENCES = "preferences-v1";

export type CookieConsent =
  | typeof CONSENT_ESSENTIAL
  | typeof CONSENT_PREFERENCES;
export type GlobalLanguage = "zh-TW" | "zh-CN" | "ja" | "en";

const COOKIE_TTL = 365 * 24 * 60 * 60;

const GLOBAL_LANGUAGE: Record<string, GlobalLanguage> = {
  "zh-Hant": "zh-TW",
  "zh-TW": "zh-TW",
  "zh-CN": "zh-CN",
  "zh-Hans": "zh-CN",
  ja: "ja",
  en: "en",
};

const hasOwn = Object.prototype.hasOwnProperty;

export function globalLanguageForLocale(locale: string): GlobalLanguage {
  return hasOwn.call(GLOBAL_LANGUAGE, locale)
    ? GLOBAL_LANGUAGE[locale]
    : "zh-TW";
}

export function normalizeGlobalLanguage(value: string | null): GlobalLanguage | null {
  if (!value || !hasOwn.call(GLOBAL_LANGUAGE, value)) return null;
  return GLOBAL_LANGUAGE[value];
}

export function parseCookie(cookieHeader: string, name: string): string | null {
  for (const part of cookieHeader.split(";")) {
    const [rawName, ...rawValue] = part.trim().split("=");
    if (rawName !== name) continue;
    try {
      return decodeURIComponent(rawValue.join("="));
    } catch {
      return null;
    }
  }
  return null;
}

export function preferenceCookieDomain(hostname: string): string | null {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  return host === "hoshivel.com" || host.endsWith(".hoshivel.com")
    ? "hoshivel.com"
    : null;
}

function cookieSuffix(maxAge: number, domain: string | null): string {
  const secure = typeof location !== "undefined" && location.protocol === "https:"
    ? "; Secure"
    : "";
  return `; Path=/; Max-Age=${maxAge}; SameSite=Lax${domain ? `; Domain=${domain}` : ""}${secure}`;
}

function writeCookie(name: string, value: string): void {
  if (typeof document === "undefined" || typeof location === "undefined") return;
  const domain = preferenceCookieDomain(location.hostname);
  if (domain) {
    // Clear the previous host-only shape before writing the shared cookie.
    document.cookie = `${name}=${cookieSuffix(0, null)}`;
  }
  document.cookie = `${name}=${encodeURIComponent(value)}${cookieSuffix(COOKIE_TTL, domain)}`;
}

function removeCookie(name: string): void {
  if (typeof document === "undefined" || typeof location === "undefined") return;
  document.cookie = `${name}=${cookieSuffix(0, null)}`;
  const domain = preferenceCookieDomain(location.hostname);
  if (domain) document.cookie = `${name}=${cookieSuffix(0, domain)}`;
}

export const LANG_PROMPT_DISMISSED_KEY = "hoshi_lang_prompt_dismissed";

export function matchBrowserLanguage(
  candidates?: readonly string[],
): GlobalLanguage | null {
  if (!candidates) return null;
  for (const raw of candidates) {
    const tag = raw.trim().toLowerCase().replace(/_/g, "-");
    if (!tag) continue;
    if (tag === "zh-tw") return "zh-TW";
    if (tag === "zh-cn") return "zh-CN";
    if (tag === "en") return "en";
    if (tag === "ja") return "ja";
    if (tag === "zh" || tag.startsWith("zh-")) {
      if (
        tag.includes("hans") ||
        tag.includes("-cn") ||
        tag.includes("-sg") ||
        tag.includes("-my")
      ) {
        return "zh-CN";
      }
      return "zh-TW";
    }
    const base = tag.split("-", 1)[0];
    if (base === "en") return "en";
    if (base === "ja") return "ja";
  }
  return null;
}

export function detectBrowserLanguage(
  nav: { languages?: readonly string[]; language?: string } | null | undefined =
    typeof navigator !== "undefined" ? navigator : undefined,
): GlobalLanguage | null {
  if (!nav) return null;
  const list =
    nav.languages && nav.languages.length > 0
      ? nav.languages
      : nav.language
        ? [nav.language]
        : [];
  return matchBrowserLanguage(list);
}

export function hasSavedLanguagePreference(
  cookieHeader: string = typeof document !== "undefined" ? document.cookie : "",
): boolean {
  const consent = parseCookie(cookieHeader, CONSENT_COOKIE);
  if (consent === CONSENT_ESSENTIAL) return false;
  return normalizeGlobalLanguage(parseCookie(cookieHeader, LANGUAGE_COOKIE)) !== null;
}

interface DismissalStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function defaultDismissalStorage(): DismissalStorage | null {
  try {
    return typeof sessionStorage !== "undefined" ? sessionStorage : null;
  } catch {
    return null;
  }
}

export function isLanguagePromptDismissed(
  storage: DismissalStorage | null = defaultDismissalStorage(),
): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(LANG_PROMPT_DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function dismissLanguagePrompt(
  storage: DismissalStorage | null = defaultDismissalStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(LANG_PROMPT_DISMISSED_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function suggestedDeviceLanguage(options: {
  currentLanguage: GlobalLanguage;
  browserLanguage: GlobalLanguage | null;
  hasSavedPreference: boolean;
  dismissed: boolean;
}): GlobalLanguage | null {
  if (options.hasSavedPreference || options.dismissed) return null;
  if (!options.browserLanguage || options.browserLanguage === options.currentLanguage) {
    return null;
  }
  return options.browserLanguage;
}

export function readConsent(): CookieConsent | null {
  if (typeof document === "undefined") return null;
  const value = parseCookie(document.cookie, CONSENT_COOKIE);
  return value === CONSENT_ESSENTIAL || value === CONSENT_PREFERENCES
    ? value
    : null;
}

export function acceptPreferences(language: GlobalLanguage): void {
  writeCookie(CONSENT_COOKIE, CONSENT_PREFERENCES);
  writeCookie(LANGUAGE_COOKIE, language);
}

export function rememberLanguage(language: GlobalLanguage): void {
  acceptPreferences(language);
}

export function useEssentialCookies(): void {
  removeCookie(LANGUAGE_COOKIE);
  removeCookie(THEME_COOKIE);
  writeCookie(CONSENT_COOKIE, CONSENT_ESSENTIAL);
}
