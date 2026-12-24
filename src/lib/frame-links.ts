/*
  Links the embedded game may ask this page to open. The frame's sandbox has no
  allow-popups, so its links do nothing on their own.

  The list lives here and is handed to the game when it asks, so the game never
  offers a link this page would refuse and the two cannot drift apart. An entry
  ending in "/" covers everything under it; any other entry is one exact address.
*/

const LINKS: readonly string[] = [
  "https://hoshivel.com/",
  "https://sr.hoshivel.com/",
  "https://help.hoshivel.com/",
  "https://id.hoshivel.com/",
  "mailto:support@hoshivel.com",
  // Where the credits on the game's About page point.
  "https://creativecommons.org/",
  "https://fonts.google.com/",
  "https://gdc.sonniss.com/",
  "https://github.com/",
  "https://incompetech.com/",
  "https://kenney.nl/",
  "https://opengameart.org/",
  "https://openfontlicense.org/",
  "https://react.dev/",
  "https://sonniss.com/",
];

export function frameLinks(gameOrigin: string): string[] {
  return [...LINKS, `${gameOrigin}/audio/CREDITS.txt`];
}

/** The address to open, or null when the frame asked for one that is not listed. */
export function allowedFrameLink(url: unknown, links: readonly string[]): string | null {
  if (typeof url !== "string") return null;
  let href: string;
  try {
    // Compare what the browser will open, not how the frame spelled it.
    href = new URL(url).href;
  } catch {
    return null;
  }
  return links.some((link) => (link.endsWith("/") ? href.startsWith(link) : href === link)) ? href : null;
}
