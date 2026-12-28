import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations, type Locale } from "@/i18n/utils";
import { fetchPlay, pickEntryId, type PlayRegion, type PlayResponse } from "@/lib/play";
import { demoUrl } from "@/lib/demo";
import { prewarmIdentity } from "@/lib/prewarm-identity";
import "./PlayLauncher.css";

/*
  Play launcher (island) -- the site's routing front end.
  It fetches probed, settled web endpoints through hoshi-svc's generic sr-game
  route API and renders a direct-launch stage rather than embedding the game in
  an iframe. Embedded frames break third-party OAuth (X-Frame-Options / 403) and
  cross-origin WebAuthn passkeys, while direct navigation uses the raw URL the
  service returned with no frontend-invented query appended. With no valid
  online or stale route it shows unavailable rather than guessing a game node.
*/

type LoadState = "loading" | "ready" | "unavailable";

function HexMark() {
  return (
    <svg className="play-launch__mark" viewBox="0 0 80 80" aria-hidden="true">
      <polygon points="40,10 66,25 66,55 40,70 14,55 14,25" />
      <circle cx="40" cy="40" r="5" />
      <path d="M40 21v14M56 49l-12-7M24 49l12-7" />
    </svg>
  );
}

function ExternalTabIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 5h5v5M19 5l-8 8M17 13v5H6V7h5" />
    </svg>
  );
}

export default function PlayLauncher({ locale }: { locale: Locale }) {
  const t = useTranslations(locale);
  const [regions, setRegions] = useState<PlayRegion[] | null>(null);
  const [recId, setRecId] = useState<string | null>(null);
  const [selId, setSelId] = useState<string | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [usingStale, setUsingStale] = useState(false);
  const requestRef = useRef(0);

  const refresh = useCallback(async () => {
    const request = ++requestRef.current;
    setLoadState("loading");
    setRegions(null);
    setRecId(null);
    setSelId(null);
    setUsingStale(false);
    try {
      const data: PlayResponse = await fetchPlay();
      if (request !== requestRef.current) return;
      const entry = pickEntryId(data);
      if (!entry) {
        setLoadState("unavailable");
        return;
      }
      setRegions(data.regions);
      setRecId(data.recommendedId);
      setSelId(entry);
      setUsingStale(data.stale);
      setLoadState("ready");
    } catch {
      if (request !== requestRef.current) return;
      setLoadState("unavailable");
    }
  }, []);

  useEffect(() => {
    void refresh();
    return () => {
      requestRef.current += 1;
    };
  }, [refresh]);

  // Refresh the keep-alive socket if the visitor lingered before reaching Play.
  useEffect(() => {
    if (loadState === "ready") prewarmIdentity();
  }, [loadState]);

  const selected = regions?.find((region) => region.id === selId) ?? null;
  const selectedAvailable = selected !== null && (selected.healthy || selected.degraded === true);
  const regionLabel = (region: PlayRegion) => {
    // `default` asks the edge to choose a region; it is not a geographic code.
    if (region.region.trim().toLowerCase() === "default") return t("play.defaultRegion");
    const label = region.region.trim() || region.country.trim();
    return label ? label.toUpperCase() : t("play.unknownRegion");
  };

  return (
    <div className="play-launcher">
      <div
        className="play-nodes-bar"
        role="group"
        aria-label={t("play.serversTitle")}
        aria-busy={loadState === "loading"}
      >
        {loadState === "loading" && <div className="play-ncard play-ncard--skeleton" aria-hidden="true" />}
        {loadState === "unavailable" && (
          <div className="play-route-state" role="status">
            <span className="play-route-state__mark" aria-hidden="true">◈</span>
            <span>
              <strong>{t("play.unavailable")}</strong>
              <small>{t("play.unavailableHint")}</small>
            </span>
            <button type="button" className="sr-btn sr-btn--ghost" onClick={() => void refresh()}>
              {t("play.retry")}
            </button>
          </div>
        )}
        {regions?.map((region) => {
          const degraded = region.degraded || !region.healthy;
          return (
            <button
              key={region.id}
              type="button"
              aria-pressed={selId === region.id}
              className={`play-ncard${selId === region.id ? " is-selected" : ""}${degraded ? " is-degraded" : ""}`}
              onClick={() => setSelId(region.id)}
            >
              <span className="play-ncard__top">
                <span className={`play-ncard__dot${degraded ? " is-degraded" : ""}`} aria-hidden="true" />
                <b>{regionLabel(region)}</b>
                {recId === region.id && <span className="play-ncard__rec">{t("play.recommended")}</span>}
              </span>
              <span className="play-ncard__stat">
                <span className="play-ncard__ping">
                  {region.latencyMs > 0 ? (
                    <>
                      {Math.round(region.latencyMs)}
                      <i>ms</i>
                    </>
                  ) : (
                    "—"
                  )}
                </span>
                <span className="play-ncard__load" aria-hidden="true">
                  <span style={{ width: `${Math.round(region.load * 100)}%` }} />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={`play-launch${loadState === "loading" ? " is-loading" : ""}${selectedAvailable ? " is-ready" : ""}`}
        aria-busy={loadState === "loading"}
      >
        <HexMark />
        <div className="play-launch__actions">
          {selectedAvailable && selected ? (
            <>
              <a
                className="sr-btn sr-btn--primary play-enter"
                href={selected.url}
                onClick={() => {
                  prewarmIdentity({ force: true });
                }}
              >
                {t("play.enter")}
              </a>
              <a
                className="sr-btn sr-btn--ghost play-newtab"
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  prewarmIdentity({ force: true });
                }}
              >
                <ExternalTabIcon />
                <span>{t("play.newTab")}</span>
              </a>
            </>
          ) : (
            <>
              <button type="button" className="sr-btn sr-btn--primary play-enter" disabled>
                {t("play.enter")}
              </button>
              <button type="button" className="sr-btn sr-btn--ghost play-newtab" disabled>
                <ExternalTabIcon />
                <span>{t("play.newTab")}</span>
              </button>
            </>
          )}
          <a
            className="sr-btn sr-btn--ghost play-demo"
            href={demoUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{t("cta.demo")}</span>
          </a>
        </div>
      </div>

      {usingStale && <p className="play-route-stale" role="status">{t("play.stale")}</p>}
    </div>
  );
}
