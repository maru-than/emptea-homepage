"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { CONTACT } from "@/components/home/brand";
import { Pill } from "@/components/home/chrome";
import { cn } from "@/lib/utils";

/* The Beast Wars beta page as one scroll: the start screen (Figma "TV - 1"), then a hand catches an iPhone (a 9:16
   frame sequence in /public/beast-wars/frames, drawn on a canvas as you scroll, like Apple's product pages), its screen
   turns on and plays a real recording of getting the beta. Where you have to download or tap something the scroll holds (a
   snap point) and an iOS-style card rises from the bottom with the real link (Figma "Frame 4"). Mobile-first: the
   frame fills the width and stands on the bottom edge, so the arm leaves the screen there. */

export const TESTFLIGHT = "https://apps.apple.com/app/testflight/id899247664";
/** The public TestFlight link once there is one; until then the buttons ask for an invite by mail. */
export const INVITE: string | null = "https://testflight.apple.com/join/22NC1mdP";
export const JOIN = INVITE ?? CONTACT;

const FRAMES = 145;
const frameSrc = (i: number) => `/beast-wars/frames/${String(i + 1).padStart(3, "0")}.webp`;

/** The phone's screen (inside the bezel) in the film's last frame, in % of the frame; corners of 30 of 720 px. */
const SCREEN = { left: 36.44, top: 32.38, width: 26.97, height: 33.43, radius: "15.5% / 7%" };

/* A real screen recording of getting the beta (public/beast-wars/install.mp4, 30 fps), cut into one part per step
   that needs a tap; it ends on the game's TestFlight page, which later steps keep. Each part ends on the moment you
   have to tap, held for 12 extra frames so a late stop still shows that frame. */
const VIDEO = "/beast-wars/install.mp4?v=3"; // bump with every new cut: Safari keeps old video
const FPS = 30;
const PARTS = [0, 294, 576, 692]; // first frame of each part, then the end
const PAD = 12;
/** Where a part stops: inside its held frames. */
const stopAt = (i: number) => (PARTS[i + 1] - PAD / 2) / FPS;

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

const steps: { title: string; sub: string; card?: Card }[] = [
  {
    title: "Download TestFlight",
    sub: "Apple’s free app for betas, from the App Store.",
    card: { icon: "testflight", kicker: "TestFlight", name: "Apple", action: "Download", href: TESTFLIGHT },
  },
  {
    title: "Open your invite in Safari",
    sub: "Then tap View in TestFlight on the invite page.",
    card: { icon: "game", kicker: "Invite link", name: "Beast Wars beta", action: INVITE ? "Open" : "Ask", href: JOIN },
  },
  {
    title: "Install Beast Wars",
    sub: "TestFlight installs the beta. New builds arrive there too.",
    card: { icon: "game", kicker: "TestFlight", name: "Beast Wars", action: "Install", href: JOIN },
  },
  {
    title: "Bid, then fight",
    sub: "Win a beast, an armor and a gun at auction, then play the fight yourself.",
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
  const video = useRef<HTMLVideoElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLDivElement>(null);
  const captions = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = section.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const vid = video.current!;
    const imgs: HTMLImageElement[] = [];
    let shown = -1;
    let raf = 0;

    /* The recording plays the step you scroll into, in real time, and stops on its tap moment. Scrolling back shows
       a step's tap moment at once. Without motion (or when the phone refuses to play) every step shows that frame. */
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let part = -1;
    let watch = 0;
    const hold = (i: number) => {
      cancelAnimationFrame(watch);
      vid.pause();
      vid.currentTime = Math.max(0, stopAt(i));
    };
    const play = (i: number) => {
      if (still) return hold(i);
      cancelAnimationFrame(watch);
      if (vid.currentTime < PARTS[i] / FPS || vid.currentTime >= stopAt(i)) vid.currentTime = PARTS[i] / FPS;
      const end = stopAt(i);
      const tick = () => {
        if (vid.currentTime >= end) {
          vid.pause();
          return;
        }
        watch = requestAnimationFrame(tick);
      };
      vid.play().then(tick, () => hold(i));
    };
    const enter = (step: number) => {
      const i = Math.min(step, PARTS.length - 2);
      if (i === part) return;
      const forward = i > part;
      part = i;
      if (i < 0) {
        cancelAnimationFrame(watch);
        vid.pause();
        vid.currentTime = 0;
      } else if (forward) play(i);
      else hold(i);
    };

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

      /* The push-in: scale about the phone's middle and move it to FOCUS (never past 60% of the width). The stage is
         the full screen (lvh, behind Safari's floating bar); the phone is placed within the part above the bar (svh). */
      const w = cv.offsetWidth;
      const ch = cv.offsetHeight;
      const H = stage.current!.offsetHeight;
      const V = probe.current!.offsetHeight;
      const k = clamp((f - PUSH) / (1 - PUSH));
      const e = k * k * (3 - 2 * k);
      const end = Math.max(1, Math.min((PHONE * V) / ((ch * SCREEN.height) / 100), (0.6 * vw) / ((w * SCREEN.width) / 100)));
      const cy = H - ch + (ch * (SCREEN.top + SCREEN.height / 2)) / 100;
      frame.current!.style.transform = `translateY(${(FOCUS * V - cy) * e}px) scale(${1 + (end - 1) * e})`;

      screen.current!.style.opacity = String(clamp((u - plan.steps[0].start) / 0.3));
      enter(plan.steps.findLastIndex((p) => u >= p.start));

      // A step fades in over the second half of its coming-in part and out over the first half of the next one's.
      plan.steps.forEach((p, i) => {
        const next = plan.steps[i + 1];
        const into = i === 0 ? clamp((u - p.start) / SHOW) : clamp(((u - p.start) / SHOW) * 2 - 1);
        const out = next ? clamp(((u - next.start) / SHOW) * 2) : 0;
        const a = into * (1 - out);
        fade(captions.current[i]!, a, 16 * (1 - into) - 16 * out);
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
      cancelAnimationFrame(watch);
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
        style={{ height: `calc(${plan.total * UNIT}svh + 100lvh)` }}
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

        <div ref={stage} className="sticky top-0 h-lvh overflow-hidden">
          <div ref={probe} aria-hidden="true" className="invisible absolute inset-x-0 top-0 h-svh" />
          {/* The film stands on the bottom edge: the arm leaves the screen there. */}
          <div
            ref={frame}
            className="absolute inset-x-0 bottom-0 mx-auto aspect-[9/16] w-[min(100vw,100svh*9/16)] will-change-transform"
            style={{ transformOrigin: `${SCREEN.left + SCREEN.width / 2}% ${SCREEN.top + SCREEN.height / 2}%` }}
          >
            <canvas ref={canvas} className="size-full" aria-hidden="true" />
            <div
              ref={screen}
              className="absolute overflow-hidden bg-black opacity-0"
              style={{
                left: `${SCREEN.left}%`,
                top: `${SCREEN.top}%`,
                width: `${SCREEN.width}%`,
                height: `${SCREEN.height}%`,
                borderRadius: SCREEN.radius,
              }}
              aria-hidden="true"
            >
              {/* Fills the screen exactly: the recording is 1.3% wider for its height than the filmed phone. */}
              <video
                ref={video}
                src={VIDEO}
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                disableRemotePlayback
                className="size-full object-fill"
              />
              {/* The Dynamic Island, which the recording leaves out where an app fills the screen. */}
              <div className="absolute left-[34.45%] top-[1.6%] h-[4.16%] w-[31.1%] rounded-full bg-black" />
            </div>
          </div>

          {/* The arm fades into the page at the bottom of the screen, below the phone (which ends near 89% of the
              height once pushed in); it stays put while the camera moves, and the cards rise over it. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[11svh]"
            style={{ background: "linear-gradient(to bottom, rgb(255 255 255 / 0), rgb(255 255 255 / 0.6) 50%, #fff)" }}
            aria-hidden="true"
          />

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
                className="invisible absolute inset-x-3 mx-auto max-w-[400px] opacity-0"
                style={{ bottom: "calc(100lvh - 100svh + max(0.75rem, env(safe-area-inset-bottom)))" }}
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

function TestFlightIcon({ className }: { className?: string }) {
  return (
    <span className={cn("flex aspect-square items-center justify-center bg-gradient-to-b from-[#3aa0ff] to-[#0a5fd6]", className)}>
      <Download className="size-1/2 text-white" strokeWidth={2.4} aria-hidden="true" />
    </span>
  );
}
