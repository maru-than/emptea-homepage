import Image from "next/image";
import { AppIcon, type App } from "@/components/home/brand";
import { cn } from "@/lib/utils";

/** iPhone 17 Pro Max frame from the Figma phone simulator. Width drives everything. */
export function Phone({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-[626/1287] shrink-0 self-start drop-shadow-[0_12px_12px_rgba(0,0,0,0.12)]", className)}>
      <div className="absolute inset-[1.79%_4.47%_1.79%_4.63%] flex flex-col overflow-hidden rounded-[11.95%/5.48%] bg-black text-ink">
        {children}
      </div>
      <Image
        src="/iphone-17-pro-max.png"
        alt=""
        fill
        sizes="320px"
        className="pointer-events-none select-none"
        priority
      />
    </div>
  );
}

/** A real app screen filling the display (status bar included). A .mp4/.webm source plays as a silent loop. */
export function Shot({
  src,
  alt = "",
  sizes = "320px",
  priority = false,
}: {
  src: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (/\.(mp4|webm)$/.test(src)) {
    return (
      <video
        src={src}
        aria-label={alt || undefined}
        className="absolute inset-0 size-full object-cover object-top"
        autoPlay
        muted
        loop
        playsInline
      />
    );
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />;
}

/** Stand-in screen for an app that has no screenshots yet: its icon and status on a wash of its accent. */
export function PlaceholderScreen({ app }: { app: App }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center"
      style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${app.accent} 14%, white), white 70%)` }}
    >
      <AppIcon app={app.id} className="w-[22%]" decorative />
      <p className="text-[15px] leading-tight tracking-[-0.03em] text-ink">
        {app.name}
        <span className="block text-dim">{app.status}</span>
      </p>
    </div>
  );
}
