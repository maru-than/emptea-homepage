"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Play } from "lucide-react";
import { CONTACT } from "@/components/home/brand";
import { Pill } from "@/components/home/chrome";
import { cn } from "@/lib/utils";

/* The Beast Wars beta page as one scroll: the start screen (Figma "TV - 1"), then a hand catches an iPhone (a 9:16
   frame sequence in /public/beast-wars/frames, drawn on a canvas as you scroll, like Apple's product pages), its screen
   turns on and walks through getting the beta. Where you have to download or tap something the scroll holds (a
   snap point) and an iOS-style card rises from the bottom with the real link (Figma "Frame 4"). Mobile-first: the
   frame fills the width and stands on the bottom edge, so the arm leaves the screen there. */

export const TESTFLIGHT = "https://apps.apple.com/app/testflight/id899247664";
/** The public TestFlight link once there is one; until then the buttons ask for an invite by mail. */
export const INVITE: string | null = "https://testflight.apple.com/join/22NC1mdP";
export const JOIN = INVITE ?? CONTACT;

const FRAMES = 145;
const frameSrc = (i: number) => `/beast-wars/frames/${String(i + 1).padStart(3, "0")}.webp`;

/** The phone's screen in the film's last frame, in % of the frame. */
const SCREEN = { left: 36.25, top: 32.34, width: 27.08, height: 33.75, radius: "12.3% / 5.6%" };

/* The scroll, in units of half a screen: the start screen, the film, then per step a part where it comes in and,
   where there is something to do, a hold with its card. */
const UNIT = 50; // svh
const HERO = 0.6;
const FILM = 3.2;
const SHOW = 0.8;
const HOLD = 1.2;
const TAIL = 0.6;
/** Once the phone is still (from this share of the film) the camera pushes in until the phone is PHONE of the
    viewport's height, its middle at FOCUS of the height: room for the words above it. */
const PUSH = 0.72;
const PHONE = 0.56;
const FOCUS = 0.6;

type Card = { icon: "testflight" | "game"; kicker: string; name: string; action: string; href: string };

const steps: { title: string; sub: string; Screen: () => React.ReactNode; card?: Card }[] = [
  {
    title: "Download TestFlight",
    sub: "Apple’s free app for betas, from the App Store.",
    Screen: StoreScreen,
    card: { icon: "testflight", kicker: "TestFlight", name: "Apple", action: "Download", href: TESTFLIGHT },
  },
  {
    title: "Open your invite in Safari",
    sub: "Then tap View in TestFlight on the invite page.",
    Screen: SafariScreen,
    card: { icon: "game", kicker: "Invite link", name: "Beast Wars beta", action: INVITE ? "Open" : "Ask", href: JOIN },
  },
  {
    title: "Install Beast Wars",
    sub: "TestFlight installs the beta. New builds arrive there too.",
    Screen: InstallScreen,
    card: { icon: "game", kicker: "TestFlight", name: "Beast Wars", action: "Install", href: JOIN },
  },
  {
    title: "Bid, then fight",
    sub: "Win a beast, an armor and a gun at auction, then play the fight yourself.",
    Screen: PlayScreen,
  },
];

// Where each step starts and holds, in units.
const plan = (() => {
  let u = HERO + FILM;
  const out = steps.map((s) => {
    const start = u;
    const hold = (u += SHOW);
    if (s.card) u += HOLD;
    return { start, hold, end: u };
  });
  return { steps: out, total: u + TAIL };
})();

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function BetaFilm() {
  const section = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const captions = useRef<(HTMLDivElement | null)[]>([]);
  const screens = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = section.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const imgs: HTMLImageElement[] = [];
    let shown = -1;
    let raf = 0;

    // The holds are snap points: the scroll gives way only to a firmer push.
    const root = document.documentElement;
    root.style.scrollSnapType = "y proximity";

    const fit = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.offsetWidth * d);
      cv.height = Math.round(cv.offsetHeight * d);
      shown = -1;
      update();
    };

    // The nearest frame that has loaded, so fast scrolling never shows a blank.
    const draw = (want: number) => {
      for (let k = 0; k < FRAMES; k++) {
        for (const i of [want - k, want + k]) {
          const img = imgs[i];
          if (img?.complete && img.naturalWidth) {
            if (i === shown) return;
            ctx.drawImage(img, 0, 0, cv.width, cv.height);
            shown = i;
            return;
          }
        }
      }
    };

    const fade = (n: HTMLElement, a: number, dy = 0) => {
      n.style.opacity = String(a);
      n.style.transform = dy ? `translateY(${dy}px)` : "";
      n.style.visibility = a > 0.01 ? "visible" : "hidden";
    };

    const update = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const unit = (el.offsetHeight - vh) / plan.total;
      const u = -el.getBoundingClientRect().top / unit;

      // A little scroll brings the bar in, then the start screen fades out to make room for the film.
      fade(nav.current!, clamp(u / 0.12), -12 * (1 - clamp(u / 0.12)));
      const h = clamp((u - 0.12) / (HERO - 0.12));
      fade(hero.current!, 1 - h, -32 * h);

      const f = clamp((u - HERO) / FILM);
      draw(Math.round(f * (FRAMES - 1)));

      // The push-in: scale about the phone's middle and move it to FOCUS (never past 60% of the width).
      const w = cv.offsetWidth;
      const ch = cv.offsetHeight;
      const k = clamp((f - PUSH) / (1 - PUSH));
      const e = k * k * (3 - 2 * k);
      const end = Math.max(1, Math.min((PHONE * vh) / ((ch * SCREEN.height) / 100), (0.6 * vw) / ((w * SCREEN.width) / 100)));
      const cy = vh - ch + (ch * (SCREEN.top + SCREEN.height / 2)) / 100;
      frame.current!.style.transform = `translateY(${(FOCUS * vh - cy) * e}px) scale(${1 + (end - 1) * e})`;

      screen.current!.style.opacity = String(clamp((u - plan.steps[0].start) / 0.3));

      // A step fades in over the second half of its coming-in part and out over the first half of the next one's.
      plan.steps.forEach((p, i) => {
        const next = plan.steps[i + 1];
        const into = i === 0 ? clamp((u - p.start) / SHOW) : clamp(((u - p.start) / SHOW) * 2 - 1);
        const out = next ? clamp(((u - next.start) / SHOW) * 2) : 0;
        const a = into * (1 - out);
        fade(captions.current[i]!, a, 16 * (1 - into) - 16 * out);
        screens.current[i]!.style.opacity = String(a);
        const card = cards.current[i];
        if (card) {
          const c = Math.min(clamp((u - p.hold) / 0.2), clamp((p.end - u) / 0.2));
          fade(card, c, 24 * (1 - c));
          card.style.pointerEvents = c > 0.5 ? "auto" : "none";
        }
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // First frame now, the rest in order behind it.
    for (let i = 0; i < FRAMES; i++) {
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (shown < 0 || Math.abs(i - shown) < 3) onScroll();
      };
      img.src = frameSrc(i);
      imgs.push(img);
    }

    fit();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(raf);
      root.style.scrollSnapType = "";
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <>
      <header ref={nav} className="invisible fixed inset-x-0 top-0 z-40 bg-white/75 opacity-0 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:h-20 sm:px-8 lg:px-16">
          <a href="#top" aria-label="Beast Wars, back to the top" className="inline-flex min-h-11 items-center">
            <Image src="/beast-wars/beast-wars-logo.svg" alt="" width={52} height={40} unoptimized />
          </a>
          <div className="flex items-center gap-4">
            <Link href="/" className="hidden min-h-11 items-center text-sm text-dim transition-colors hover:text-ink sm:inline-flex">
              by emptea
            </Link>
            <Pill href={JOIN}>{INVITE ? "Join the beta" : "Ask for an invite"}</Pill>
          </div>
        </nav>
      </header>

      <section
        ref={section}
        id="top"
        aria-label="How to join the Beast Wars beta"
        className="relative bg-white"
        style={{ height: `${plan.total * UNIT + 100}svh` }}
      >
        {plan.steps.map((p, i) =>
          steps[i].card ? (
            <div
              key={i}
              aria-hidden="true"
              className="absolute inset-x-0 h-px snap-start"
              style={{ top: `${(p.hold + HOLD / 2) * UNIT}svh` }}
            />
          ) : null,
        )}

        <div className="sticky top-0 h-svh overflow-hidden">
          {/* The film stands on the bottom edge: the arm leaves the screen there. */}
          <div
            ref={frame}
            className="absolute inset-x-0 bottom-0 mx-auto aspect-[9/16] w-[min(100vw,100svh*9/16)] will-change-transform"
            style={{ transformOrigin: `${SCREEN.left + SCREEN.width / 2}% ${SCREEN.top + SCREEN.height / 2}%` }}
          >
            <canvas ref={canvas} className="size-full" aria-hidden="true" />
            <div
              ref={screen}
              className="@container absolute overflow-hidden bg-black text-white opacity-0"
              style={{
                left: `${SCREEN.left}%`,
                top: `${SCREEN.top}%`,
                width: `${SCREEN.width}%`,
                height: `${SCREEN.height}%`,
                borderRadius: SCREEN.radius,
              }}
              aria-hidden="true"
            >
              {steps.map(({ Screen, title }, i) => (
                <div
                  key={title}
                  ref={(n) => {
                    screens.current[i] = n;
                  }}
                  className="absolute inset-0 opacity-0"
                >
                  <Screen />
                </div>
              ))}
            </div>
          </div>

          {/* The start screen (Figma "TV - 1"). */}
          <div ref={hero} className="absolute inset-0 flex items-center justify-center px-6">
            <div className="flex w-[260px] flex-col items-center gap-6">
              <div className="flex w-full flex-col gap-3">
                <h1>
                  <Image src="/beast-wars/beast-wars-logo.svg" alt="Beast Wars" width={260} height={200} priority unoptimized />
                </h1>
                <p className="text-center text-[14px] tracking-[-0.03em]">
                  <span className="block text-[#aaa]">A new world awaits. Join the Beta.</span>
                  <span className="block text-[#ff7501]">Scroll down to learn more.</span>
                </p>
              </div>
              <Image src="/beast-wars/chevron.svg" alt="" width={43} height={40} className="rotate-90" unoptimized />
            </div>
          </div>

          {/* Words above the phone, one caption per step. */}
          <div className="absolute inset-x-0 top-[max(5.5rem,10svh)] px-6 text-center">
            {steps.map(({ title, sub }, i) => (
              <div
                key={title}
                ref={(n) => {
                  captions.current[i] = n;
                }}
                className="invisible absolute inset-x-6 top-0 opacity-0"
              >
                <p className="font-mono text-xs text-dim">
                  {i + 1} / {steps.length}
                </p>
                <h2 className="text-title mt-2 text-balance text-ink">{title}</h2>
                <p className="mt-1 text-balance text-[15px] text-dim">{sub}</p>
              </div>
            ))}
          </div>

          {/* The card for the step that needs a tap (Figma "Frame 4"). */}
          {steps.map(({ card }, i) =>
            card ? (
              <div
                key={i}
                ref={(n) => {
                  cards.current[i] = n;
                }}
                className="invisible absolute inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] mx-auto max-w-[400px] opacity-0"
              >
                <DownloadCard {...card} />
              </div>
            ) : null,
          )}
        </div>
      </section>
    </>
  );
}

function DownloadCard({ icon, kicker, name, action, href }: Card) {
  return (
    <div className="flex items-center gap-2.5 rounded-[24px] bg-[#eee] p-1 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)]">
      {icon === "testflight" ? (
        <TestFlightIcon className="size-20 shrink-0 rounded-[24px]" />
      ) : (
        <Image src="/beast-wars/beast-wars-icon.png" alt="" width={80} height={80} className="size-20 shrink-0 rounded-[24px]" />
      )}
      <p className="min-w-0 flex-1 text-[14px] tracking-[-0.03em]">
        <span className="block text-[#aaa]">{kicker}</span>
        <span className="block truncate text-black">{name}</span>
      </p>
      <div className="flex shrink-0 items-center pr-4">
        <a
          href={href}
          className="rounded-full bg-[#007bff] px-3 py-1 text-[16px] font-semibold tracking-[-0.03em] text-white transition-transform active:scale-95"
        >
          {action}
        </a>
      </div>
    </div>
  );
}

/* ── the phone's screens (dark, sized in cqw so they scale with the phone) ── */

function TestFlightIcon({ className }: { className?: string }) {
  return (
    <span className={cn("flex aspect-square items-center justify-center bg-gradient-to-b from-[#3aa0ff] to-[#0a5fd6]", className)}>
      <Download className="size-1/2 text-white" strokeWidth={2.4} aria-hidden="true" />
    </span>
  );
}

function GameIcon({ className }: { className?: string }) {
  return (
    <Image src="/beast-wars/beast-wars-icon.png" alt="" width={128} height={128} className={cn("aspect-square rounded-[22.5%]", className)} />
  );
}

function Island() {
  return <div className="mx-auto mt-[3.5cqw] h-[8cqw] w-[30cqw] shrink-0 rounded-full bg-black ring-1 ring-white/5" />;
}

function Button({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-[2cqw] rounded-full bg-[#0a84ff] px-[6cqw] py-[2.4cqw] text-[5.8cqw] font-semibold text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}

function StoreScreen() {
  return (
    <div className="flex h-full flex-col bg-[#0b0b0c] px-[7cqw]">
      <Island />
      <div className="mt-[14cqw] flex items-center gap-[5cqw]">
        <TestFlightIcon className="w-[26cqw] shrink-0 rounded-[22.5%]" />
        <div className="min-w-0 text-left">
          <p className="text-[7cqw] font-semibold leading-tight">TestFlight</p>
          <p className="text-[5cqw] text-white/50">Apple</p>
          <Button className="mt-[3cqw]">Get</Button>
        </div>
      </div>
      <div className="mt-[10cqw] grid grid-cols-3 gap-[3cqw] border-t border-white/10 pt-[5cqw] text-center text-[4.4cqw] text-white/50">
        <span>
          <b className="block text-[5cqw] font-semibold text-white/80">Free</b>Price
        </span>
        <span>
          <b className="block text-[5cqw] font-semibold text-white/80">4+</b>Age
        </span>
        <span>
          <b className="block text-[5cqw] font-semibold text-white/80">Apple</b>Developer
        </span>
      </div>
    </div>
  );
}

function SafariScreen() {
  return (
    <div className="flex h-full flex-col bg-[#0b0b0c] text-center">
      <Island />
      <div className="flex flex-1 flex-col items-center px-[7cqw]">
        <GameIcon className="mt-[12cqw] w-[28cqw]" />
        <p className="mt-[4cqw] text-[6.6cqw] font-semibold leading-tight">Join the Beast Wars beta</p>
        <p className="mt-[1.5cqw] text-[5cqw] leading-snug text-white/55">You need TestFlight on this iPhone.</p>
        <Button className="mt-[6cqw] w-full">View in TestFlight</Button>
      </div>
      <div className="mx-[5cqw] mb-[5cqw] rounded-full bg-white/10 py-[2.6cqw] text-[4.4cqw] text-white/70">
        testflight.apple.com
      </div>
    </div>
  );
}

function InstallScreen() {
  return (
    <div className="flex h-full flex-col items-center bg-[#0b0b0c] px-[7cqw] text-center">
      <Island />
      <GameIcon className="mt-[16cqw] w-[30cqw]" />
      <p className="mt-[5cqw] text-[7cqw] font-semibold leading-tight">Beast Wars</p>
      <p className="mt-[1cqw] text-[5cqw] text-white/55">Beta · 90 days to test</p>
      <Button className="mt-[7cqw] w-full">Install</Button>
    </div>
  );
}

function PlayScreen() {
  return (
    <div className="flex h-full flex-col items-center bg-[#0b0b0c] px-[7cqw] text-center">
      <Island />
      <GameIcon className="mt-[16cqw] w-[30cqw]" />
      <p className="mt-[5cqw] text-[7cqw] font-semibold leading-tight">Ready to fight</p>
      <p className="mt-[1cqw] text-[5cqw] leading-snug text-white/55">Bid on a beast, then play the fight.</p>
      <Button className="mt-[7cqw] w-full">
        <Play className="size-[4.6cqw] fill-current" aria-hidden="true" /> Open
      </Button>
    </div>
  );
}
