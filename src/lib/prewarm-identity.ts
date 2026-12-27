export const IDENTITY_ORIGIN = "https://id.hoshivel.com";
export const IDENTITY_DISCOVERY_PATH = "/.well-known/openid-configuration";
// Keep cooldown under typical 30–60s browser/nginx HTTP/2 idle timeouts so a
// player who reads the page before entering refreshes an expired socket.
export const PREWARM_COOLDOWN_MS = 25_000;

const lastWarmedAt = new Map<string, number>();

export function isLoopbackHost(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  return (
    normalized === "" ||
    normalized === "localhost" ||
    normalized.endsWith(".localhost") ||
    normalized === "0.0.0.0" ||
    normalized === "127.0.0.1" ||
    /^127(?:\.\d{1,3}){3}$/.test(normalized) ||
    normalized === "::1" ||
    normalized === "[::1]"
  );
}

export function isHoshivelHost(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase().replace(/\.$/, "");
  if (normalized === "hoshivel.com") return true;
  if (!normalized.endsWith(".hoshivel.com")) return false;
  const sub = normalized.slice(0, -".hoshivel.com".length);
  return sub.length > 0 && !sub.startsWith(".") && !sub.endsWith(".") && !sub.includes("..");
}

type PrewarmNavigator = Pick<Navigator, "onLine"> & {
  connection?: { saveData?: boolean; effectiveType?: string };
};

export interface PrewarmIdentityOptions {
  origin?: string;
  host?: string;
  fetchImpl?: typeof fetch;
  now?: () => number;
  force?: boolean;
  nav?: PrewarmNavigator;
}

/**
 * Warm the browser's credentialed connection pool for Hoshi ID using a
 * side-effect-free GET to the OIDC discovery document.
 */
export function prewarmIdentity(options: PrewarmIdentityOptions = {}): boolean {
  const fetchImpl =
    options.fetchImpl ?? (typeof fetch === "function" ? fetch : undefined);
  if (typeof fetchImpl !== "function") return false;

  const nav =
    options.nav ??
    (typeof navigator !== "undefined" ? (navigator as PrewarmNavigator) : undefined);
  if (nav?.onLine === false) return false;
  const conn = nav?.connection;
  // Always honor explicit data-saver preference even on user-initiated force prewarm.
  if (conn?.saveData === true) return false;
  if (
    !options.force &&
    (conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g")
  ) {
    return false;
  }

  const host =
    options.host ??
    (typeof window !== "undefined" ? window.location.hostname : "");
  // Skip dialing production id.hoshivel.com from local dev, preview hosts, or offline tests.
  if (options.origin === undefined && !isHoshivelHost(host)) return false;

  let origin: string;
  try {
    const parsed = new URL(options.origin ?? IDENTITY_ORIGIN);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    origin = parsed.origin;
  } catch {
    return false;
  }

  const now = (options.now ?? Date.now)();
  const prev = lastWarmedAt.get(origin);
  if (!options.force && prev !== undefined && now - prev < PREWARM_COOLDOWN_MS) {
    return false;
  }
  lastWarmedAt.set(origin, now);

  // Do not change `credentials: "include"` to `"omit"` or `"same-origin"`:
  // browsers partition uncredentialed cross-origin requests into the anonymous
  // socket pool, which top-level and iframe navigations cannot reuse. Because
  // *.hoshivel.com is same-site, SameSite=Lax cookies ride over TLS to
  // `/.well-known/openid-configuration`, where Hoshi ID's `handleDiscovery`
  // ignores them with zero DB, Set-Cookie, or risk-scoring side effects.
  // `cache: "no-store"` forces a real wire round-trip so TLS resumption,
  // HTTP/2 keep-alive, and Alt-Svc discovery stay warm without caching an
  // opaque response that could poison future CORS reads.
  void Promise.resolve()
    .then(() =>
      fetchImpl(`${origin}${IDENTITY_DISCOVERY_PATH}`, {
        mode: "no-cors",
        credentials: "include",
        cache: "no-store",
      }),
    )
    .catch(() => {});
  return true;
}

/**
 * Defer the warm-up GET until after page load and browser idle so it never
 * competes with LCP, fonts, or the initial route decision request.
 */
export function scheduleIdentityPrewarm(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (document.querySelector('meta[name="robots"][content="noindex"]')) return;

  const runIdle = () => {
    const ric = (
      window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number },
        ) => number;
      }
    ).requestIdleCallback;
    if (typeof ric === "function") {
      ric(() => {
        prewarmIdentity();
      }, { timeout: 2500 });
    } else {
      window.setTimeout(() => {
        prewarmIdentity();
      }, 400);
    }
  };

  const runWhenVisible = () => {
    if (document.visibilityState === "hidden") {
      const onVisibilityChange = () => {
        if (document.visibilityState === "visible") {
          document.removeEventListener("visibilitychange", onVisibilityChange);
          runIdle();
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange);
      return;
    }
    runIdle();
  };

  if (document.readyState === "complete") {
    runWhenVisible();
  } else {
    window.addEventListener("load", runWhenVisible, { once: true });
  }
}

export function resetIdentityPrewarmForTests(): void {
  lastWarmedAt.clear();
}
