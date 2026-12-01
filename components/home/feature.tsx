import { Check, Circle } from "lucide-react";
import { AppIcon, type App } from "@/components/home/brand";
import { Pill } from "@/components/home/chrome";
import { Phone, PlaceholderScreen, Shot } from "@/components/home/phone";
import { cn } from "@/lib/utils";

/** Page column: 1200px, 20/40px gutters. */
export function Container({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <div id={id} className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-10", className)}>
      {children}
    </div>
  );
}

/** Light grey rounded surface every feature sits on. */
export function Panel({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <div id={id} className={cn("relative isolate overflow-hidden rounded-panel bg-panel", className)}>
      {children}
    </div>
  );
}

/** Two-line section heading: first line ink, second line grey. The space keeps the accessible name readable. */
export function SectionTitle({ title, sub, className }: { title: string; sub?: string; className?: string }) {
  return (
    <h2 className={cn("text-heading text-balance text-center", className)}>
      {title}
      {sub && (
        <>
          {" "}
          <span className="block text-dim">{sub}</span>
        </>
      )}
    </h2>
  );
}

export function CheckList({
  items,
  accent,
  planned = false,
  className,
}: {
  items: string[];
  accent?: string;
  /** Plans, not features: an open ring instead of a tick. */
  planned?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-3 text-sm", className)}>
      {items.map((p) => (
        <li key={p} className="flex items-start gap-3">
          {planned ? (
            <Circle className="mt-[3px] size-3.5 shrink-0 text-brand" style={accent ? { color: accent } : undefined} strokeWidth={2.5} />
          ) : (
            <Check className="mt-[3px] size-3.5 shrink-0 text-brand" style={accent ? { color: accent } : undefined} strokeWidth={2.5} />
          )}
          {planned && <span className="sr-only">planned: </span>}
          {p}
        </li>
      ))}
    </ul>
  );
}

/**
 * App card: one grey panel with the app's name, status and checklist on one side and a cropped phone on the other
 * (stacked on phones). Sized to fit the viewport so it can sit in a StackedCards deck; the phone rises into place
 * as the card arrives (--enter).
 */
export function AppRow({ app, flip = false }: { app: App; flip?: boolean }) {
  const shot = app.screens[0];
  return (
    <Panel
      id={app.id}
      className="grid h-[calc(100svh-10rem)] max-h-[720px] min-h-[540px] scroll-mt-28 grid-rows-[auto_1fr] md:h-[560px] md:min-h-0 md:grid-cols-2 md:grid-rows-1"
    >
      <div className={cn("flex flex-col items-start gap-5 p-6 sm:p-8 md:justify-center md:gap-7 md:p-12", flip && "md:order-2")}>
        <AppIcon app={app.id} className="w-12 md:w-14" />
        <h3 className="text-[28px] leading-[1.08] font-normal tracking-[-0.04em] md:text-heading">
          {app.name} <span className="block text-faint">{app.tagline}</span>
        </h3>
        <p className="-mt-1 max-w-[380px] text-sm leading-relaxed text-dim md:-mt-3">{app.body}</p>
        <CheckList items={app.points} accent={app.accent} planned={app.planned} className="hidden gap-2.5 sm:flex md:gap-3" />
        {app.href ? (
          <Pill href={app.href} accent={app.button} arrow>
            Get {app.name}
          </Pill>
        ) : (
          <Pill accent={app.accent}>{app.status}</Pill>
        )}
      </div>

      <div className={cn("flex min-h-0 justify-center overflow-hidden px-6 pt-2 md:pt-14", flip && "md:order-1")}>
        <div
          className="will-change-transform"
          style={{ transform: "translate3d(0, calc((1 - var(--enter, 1)) * 64px), 0)" }}
        >
          <Phone className="w-[240px] sm:w-[260px] md:w-[290px]">
            {shot ? <Shot src={shot.src} alt={shot.alt} sizes="290px" /> : <PlaceholderScreen app={app} />}
          </Phone>
        </div>
      </div>
    </Panel>
  );
}

/** White floating card used inside panels for small UI mocks. */
export function MockCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[22px] bg-paper p-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.12),0_2px_4px_rgba(0,0,0,0.03)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
