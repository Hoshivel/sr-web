/*
  Shattered Realms sr-web -- the scroll cinema framework (a singleton).

  One page needs only a single Lenis smooth-scroll controller and one
  ScrollTrigger registration synced with it; each section builds its own
  ScrollTrigger timeline on the shared gsap / ScrollTrigger returned from here.

  Degradation: under reduced motion this returns null (no Lenis, no pin/scrub
  cinema), and callers use that to skip the cinema and fall back to the static
  `[data-reveal]` presentation.

  Both Lenis and GSAP are dynamically imported by `motion.ts` into their own
  chunks, fetched only during this boot.
*/

import { prefersReducedMotion, initSmoothScroll, registerScrollTrigger } from "@/lib/motion";
import type { ScrollTriggerBundle } from "@/lib/motion";
import type Lenis from "lenis";

export interface ScrollCinema extends ScrollTriggerBundle {
  lenis: Lenis | null;
}

let booted: Promise<ScrollCinema | null> | null = null;

/**
 * Resolve an anchor element to its same-page hash (e.g. "#play") when the link
 * stays on the current document. Returns null for cross-page links, bare "#",
 * and skip links so native focus/navigation behavior stays intact.
 */
export function samePageHash(anchor: HTMLAnchorElement): string | null {
  if (anchor.classList.contains("sr-skip")) return null;
  const raw = anchor.getAttribute("href");
  if (!raw || !raw.includes("#") || raw === "#") return null;
  let url: URL;
  try {
    url = new URL(raw, window.location.href);
  } catch {
    return null;
  }
  if (!url.hash || url.hash === "#") return null;
  const norm = (path: string) => path.replace(/\/+$/, "") || "/";
  if (url.origin !== window.location.origin) return null;
  if (norm(url.pathname) !== norm(window.location.pathname)) return null;
  return url.hash;
}

/**
 * Smooth scrolling for in-page anchors: intercept unmodified primary clicks on
 * same-page hash links and let Lenis glide to the target instead.
 * When the target does not exist, the click is not intercepted and native
 * behavior applies.
 */
function wireAnchorScroll(lenis: Lenis): void {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const anchor = (e.target as HTMLElement | null)?.closest?.(
      'a[href*="#"]',
    ) as HTMLAnchorElement | null;
    if (!anchor) return;
    const hash = samePageHash(anchor);
    if (!hash) return;
    let id = "";
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      id = hash.slice(1);
    }
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    lenis.dimensions.resize();
    lenis.scrollTo(target, { force: true });
    if (window.location.hash !== hash) {
      history.pushState(null, "", hash);
    }
  });
}

/**
 * Boot (or retrieve the already-booted) scroll cinema environment. Repeated calls
 * return the same promise, so Lenis is constructed once, ScrollTrigger registered
 * and synced once, and the anchor handler attached once.
 * @returns null under reduced motion.
 */
export function bootScrollCinema(): Promise<ScrollCinema | null> {
  if (booted) return booted;
  booted = (async () => {
    if (typeof window === "undefined" || prefersReducedMotion()) return null;
    // Fetch all three chunks concurrently instead of paying a serial waterfall
    // while visitors on cold cache may already be clicking header CTAs.
    const [{ default: LenisCtor }, { gsap }, { ScrollTrigger }] =
      await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
    const { lenis } = await initSmoothScroll(LenisCtor);
    const bundle = await registerScrollTrigger(lenis, { gsap, ScrollTrigger });
    if (lenis) wireAnchorScroll(lenis);
    return { ...bundle, lenis };
  })();
  return booted;
}
