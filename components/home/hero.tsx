"use client";

import { useEffect, useRef, useState } from "react";
import { apps } from "@/components/home/brand";
import { Pill } from "@/components/home/chrome";
import { Phone, PlaceholderScreen, Shot } from "@/components/home/phone";
import { cn } from "@/lib/utils";

const INTERVAL = 6000;

/** Studio hero: one card, one phone, a tab per emptea app. The primary button follows the selected app. */
export function Hero() {
  const [active, setActive] = useState(0);
  // Auto-advance until the visitor picks a tab, and never under reduced motion.
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % apps.length), INTERVAL);
    return () => clearTimeout(id);
  }, [active, auto, paused]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const app = apps[active];

  return (
    <section className="px-3 pt-16 sm:px-6 sm:pt-20">
      <div
        className="flex flex-col items-center rounded-panel bg-[#fafafa] px-5 pt-14 pb-5 text-center sm:px-[18px] sm:pt-20 sm:pb-[18px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <h1 className="text-display text-balance">
          healthmaxxing <span className="block text-faint">without distractions</span>
        </h1>
        <p className="mt-3 max-w-[600px] text-balance text-[16px] leading-relaxed text-dim">
          emptea is a small app studio in Switzerland. We make iPhone apps for your body, mind and soul, each one
          built to get you in, help you and let you go.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {app.href ? (
            <Pill href={app.href} accent={app.button} arrow>
              Get {app.name}
            </Pill>
          ) : (
            <Pill accent={app.accent}>
              {app.name} · {app.status}
            </Pill>
          )}
          <Pill href="#apps" variant="paper">
            See all apps
          </Pill>
        </div>

        <div className="relative mt-12 h-[380px] w-full overflow-hidden sm:h-[450px]">
          <div className="flex justify-center">
            <Phone className="w-[280px] sm:w-[330px]">
              {apps.map((a, i) => (
                <div
                  key={a.id}
                  id={`hero-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${i}`}
                  aria-hidden={i !== active}
                  className={cn("absolute inset-0 transition-opacity duration-700", i === active ? "opacity-100" : "opacity-0")}
                >
                  {a.screens[0] ? (
                    <Shot src={a.screens[0].src} alt={a.screens[0].alt} sizes="330px" priority={i === 0} />
                  ) : (
                    <PlaceholderScreen app={a} />
                  )}
                </div>
              ))}
            </Phone>
          </div>
          {/* phone dissolves into the card */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#fafafa]" />
        </div>

        <div
          role="tablist"
          aria-label="emptea apps"
          className="mt-8 grid w-full max-w-[360px] grid-cols-4 gap-1 rounded-full bg-[#ececec] p-1 sm:flex sm:w-auto"
        >
          {apps.map((a, i) => (
            <button
              key={a.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`hero-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`hero-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                let next: number;
                if (e.key === "ArrowRight") next = (active + 1) % apps.length;
                else if (e.key === "ArrowLeft") next = (active + apps.length - 1) % apps.length;
                else if (e.key === "Home") next = 0;
                else if (e.key === "End") next = apps.length - 1;
                else return;
                e.preventDefault();
                select(next);
                tabRefs.current[next]?.focus();
              }}
              className={cn(
                "relative min-w-0 cursor-pointer whitespace-nowrap rounded-full px-2 py-2.5 text-center text-[13px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-5 sm:text-sm",
                i === active ? "" : "text-dim hover:text-ink",
              )}
              style={i === active ? { color: a.button } : undefined}
            >
              {i === active && (
                <span className="absolute inset-0 rounded-full bg-paper shadow-[0_4px_28px_rgba(0,0,0,0.07)]" />
              )}
              <span className="relative">{a.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
