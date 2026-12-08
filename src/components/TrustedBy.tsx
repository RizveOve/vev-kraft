import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { CLIENTS } from "../siteInfo";

// How fast the strip scrolls when the names don't fit on one line.
const PIXELS_PER_SECOND = 45;

type Mode = "static" | "scroll" | "wrap";

const itemClass = "whitespace-nowrap font-display text-lg font-medium text-ink-soft/70 sm:text-xl";

function ClientList({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-x-12 pr-12">
      {CLIENTS.map((c) => (
        <li key={c} className={itemClass}>
          {c}
        </li>
      ))}
    </ul>
  );
}

export default function TrustedBy() {
  const { t } = useLanguage();
  const viewportRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLUListElement>(null);
  const [mode, setMode] = useState<Mode>("static");
  const [duration, setDuration] = useState(40);

  // Compare the names' natural one-line width with the space available. If they fit, they sit still;
  // if not, they scroll in a loop (or wrap onto more lines for people who prefer reduced motion).
  useEffect(() => {
    const viewport = viewportRef.current;
    const measure = measureRef.current;
    if (!viewport || !measure) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const width = measure.scrollWidth;
      if (width <= viewport.clientWidth) setMode("static");
      else setMode(reduceMotion.matches ? "wrap" : "scroll");
      setDuration(Math.max(20, Math.round(width / PIXELS_PER_SECOND)));
    };

    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    observer.observe(measure);
    reduceMotion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      reduceMotion.removeEventListener("change", update);
    };
  }, []);

  const fade = "linear-gradient(to right, transparent, black 6%, black 94%, transparent)";

  return (
    <section aria-labelledby="trusted-by" className="border-t border-ink/10 bg-paper-dim">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <h2 id="trusted-by" className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft/60">
          {t.hero.trustedBy}
        </h2>

        <div
          ref={viewportRef}
          className="relative mt-5 overflow-hidden"
          style={mode === "scroll" ? { maskImage: fade, WebkitMaskImage: fade } : undefined}
        >
          {/* Invisible copy used only to measure the names on a single line. */}
          <ul
            ref={measureRef}
            aria-hidden="true"
            className="invisible absolute left-0 top-0 flex w-max items-center gap-x-12"
          >
            {CLIENTS.map((c) => (
              <li key={c} className={itemClass}>
                {c}
              </li>
            ))}
          </ul>

          {mode === "wrap" ? (
            <ul className="flex flex-wrap gap-x-10 gap-y-3">
              {CLIENTS.map((c) => (
                <li key={c} className={itemClass}>
                  {c}
                </li>
              ))}
            </ul>
          ) : (
            <div
              className={`flex w-max ${mode === "scroll" ? "animate-marquee hover:[animation-play-state:paused]" : ""}`}
              style={mode === "scroll" ? { animationDuration: `${duration}s` } : undefined}
            >
              <ClientList />
              {mode === "scroll" && <ClientList hidden />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
