import Image from "next/image";
import { cn } from "@/lib/utils";

export const APP_STORE = "https://apps.apple.com/app/id6757124183";
export const CONTACT = "mailto:emptea.studios@gmail.com";

export type AppId = "crank" | "friggy" | "flexmax" | "stepcity";

export type App = {
  id: AppId;
  name: string;
  /** Short status line, shown grey under the name. */
  status: string;
  /** App Store link once the app is out. */
  href?: string;
  accent: string;
  /** Darker shade of the accent for white button text and tab labels (WCAG AA on white). */
  button: string;
  /** Points are plans, not shipped features. */
  planned?: boolean;
  /** Icon tile: a real icon image, or the emptea mark on the accent while the app has none. */
  icon?: { src: string; from: string; to: string };
  oneLiner: string;
  /** Two-line card heading under the name. */
  tagline: string;
  body: string;
  points: string[];
  /** Real app screens. Apps without any show a placeholder screen. */
  screens: { src: string; alt: string }[];
};

// Facts come from each app's own repo (metadata, README, design docs). Keep claims to what ships or is decided.
export const apps: App[] = [
  {
    id: "crank",
    name: "Crank",
    status: "out now",
    href: APP_STORE,
    accent: "#00ace1",
    button: "#0077a8",
    icon: { src: "/crank-icon.png", from: "#1f5a7a", to: "#004a68" },
    oneLiner: "the workout tracker built for strength",
    tagline: "built for strength",
    body: "Pick a plan, log every set in seconds and watch your progress fill in muscle by muscle.",
    points: [
      "88 ready-made plans for gym, home and calisthenics",
      "Nearly 400 exercises with instructions and target muscles",
      "Body map and strength ratings from beginner to elite",
      "Leaderboards, a friends feed and share cards",
    ],
    screens: [
      { src: "/screens/tracker.jpg", alt: "Crank workout tracker with sets being logged" },
      { src: "/screens/body-front.jpg", alt: "Crank body map colored by trained muscles" },
      { src: "/screens/plan-hub.jpg", alt: "Crank workout tab with today's plan" },
      { src: "/screens/leaderboard-world.jpg", alt: "Crank worldwide leaderboard podium" },
      { src: "/screens/analytics-charts.jpg", alt: "Crank analytics with bodyweight, steps and volume charts" },
      { src: "/screens/standards.jpg", alt: "Crank PR standards per muscle" },
    ],
  },
  {
    id: "friggy",
    name: "friggy",
    status: "coming soon",
    accent: "#ff592d",
    button: "#c9401b",
    icon: { src: "/friggy-icon.png", from: "#fffdf5", to: "#fffdf5" },
    oneLiner: "snap your fridge, find your next meal",
    tagline: "from fridge to plate",
    body: "Point your camera at the fridge, shelf or counter. friggy spots what you have and suggests three recipes.",
    points: [
      "Ingredients and amounts from one photo",
      "Three recipes from what you have plus pantry staples",
      "Clear steps with built-in step timers",
      "A log of every plate you cooked",
    ],
    screens: [
      { src: "/screens/friggy-explore.jpg", alt: "friggy Explore tab with recipes for what's in the fridge" },
      { src: "/screens/friggy-camera.jpg", alt: "friggy camera scanning a fridge" },
      { src: "/screens/friggy-recipe.jpg", alt: "friggy recipe with cooking steps" },
      { src: "/screens/friggy-confirm.jpg", alt: "friggy ingredient list to confirm" },
    ],
  },
  {
    id: "flexmax",
    name: "FlexMax",
    status: "in the works",
    accent: "#147fcc",
    button: "#147fcc",
    oneLiner: "a stretching guide first, a tracker second",
    tagline: "stretch with a plan",
    body: "A stretch of the day, routines for what you want to reach and simple tests that show how far you've come.",
    points: [
      "Routines for splits, desk relief, recovery and posture",
      "66 stretches with hold times and step-by-step cues",
      "Five flexibility tests with your history",
      "No account; your stretches, tests and history stay on your phone",
    ],
    screens: [],
  },
  {
    id: "stepcity",
    name: "StepCity",
    status: "early concept",
    accent: "#1ebc73",
    button: "#12804e",
    planned: true,
    oneLiner: "walk more, build a city",
    tagline: "walk to build",
    body: "The plan: your real steps turn into coins you spend on an isometric pixel city. StepCity is a working title, and nothing is playable yet.",
    points: [
      "Steps from Apple Health become coins",
      "Place and upgrade buildings, each upgrade changes how it looks",
      "The city never earns coins on its own",
    ],
    screens: [],
  },
];

export const appById = (id: AppId) => apps.find((a) => a.id === id)!;

/** App icon tile, sized by className width. */
export function AppIcon({ app, className, decorative = false }: { app: AppId; className?: string; decorative?: boolean }) {
  const { icon, accent, name } = appById(app);
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={cn(
        "relative flex aspect-square w-20 shrink-0 items-center justify-center overflow-hidden rounded-[22.5%] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.24)] ring-1 ring-inset ring-black/10",
        className,
      )}
      style={{ background: icon ? `linear-gradient(160deg, ${icon.from}, ${icon.to})` : accent }}
    >
      {icon ? (
        <Image src={icon.src} alt="" fill sizes="96px" className="object-cover" />
      ) : (
        <Mark className="size-1/2 text-white" />
      )}
    </span>
  );
}

/** emptea mark: a teacup. */
export const MARK_PATH =
  "M259.472 84.4406C258.206 74.395 242.659 65.4117 218.576 59.1436C199.948 54.3085 176.199 51.0668 150.005 50.2381C145.475 50.0824 140.871 50 136.199 50C116.533 50 97.9454 51.3324 81.4243 53.727C40.7751 59.5648 12.8574 71.7394 12.8574 85.7913C12.8574 150.282 40.7751 206.1 81.4243 232.935C97.9408 243.86 116.533 250 136.199 250C140.867 250 145.47 249.647 150.005 248.984C176.227 245.11 199.948 230.28 218.572 208.018C230.174 194.118 239.806 177.355 246.823 158.541C250.06 160.052 253.548 160.886 257.196 160.886C273.731 160.886 287.143 143.748 287.143 122.622C287.143 101.496 274.947 85.9561 259.472 84.4452V84.4406ZM257.196 145.607C255.216 145.607 253.324 145.016 251.6 143.981C255.573 130.058 258.151 115.232 259.111 99.7928C266.595 101.253 272.355 110.896 272.355 122.617C272.355 135.319 265.557 145.602 257.191 145.602L257.196 145.607Z";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="12 12 276 276" className={cn("size-6", className)} aria-hidden="true">
      <path fill="currentColor" d={MARK_PATH} />
    </svg>
  );
}

/** Wordmark: accent teacup beside the name, set tight like a logotype. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-[0.22em] text-[22px] leading-none tracking-[-0.05em]", className)}>
      <Mark className="size-[0.95em] translate-y-[0.08em] text-brand" />
      emptea
    </span>
  );
}
