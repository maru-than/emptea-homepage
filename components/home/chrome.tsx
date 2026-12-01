import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, Wordmark, apps } from "@/components/home/brand";
import { MobileMenu } from "@/components/home/mobile-menu";
import { cn } from "@/lib/utils";

/**
 * Pill button. `brand` is the coloured primary (pass `accent` to tint it per app), `panel` the grey secondary,
 * `paper` the white secondary with a soft shadow. Without `href` it renders as a quiet status label: white, grey
 * text and an accent dot, so it never passes for a button.
 */
export function Pill({
  href,
  children,
  variant = "brand",
  accent,
  arrow = false,
  className,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "brand" | "panel" | "paper";
  accent?: string;
  arrow?: boolean;
  className?: string;
}) {
  if (!href) {
    return (
      <span
        className={cn(
          "inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full bg-paper px-4 py-2 text-xs text-dim ring-1 ring-inset ring-black/[0.06] sm:min-h-11 sm:px-5 sm:py-3 sm:text-sm",
          className,
        )}
      >
        {accent && <span className="size-2 shrink-0 rounded-full" style={{ background: accent }} aria-hidden="true" />}
        {children}
      </span>
    );
  }

  const classes = cn(
    "h-auto min-h-10 gap-2 rounded-full px-4 py-2 text-xs font-normal transition-[background-color,filter,transform] duration-200 sm:min-h-11 sm:px-6 sm:py-3 sm:text-sm",
    "active:scale-[0.96]",
    variant === "brand" && "bg-brand text-white hover:bg-brand-hover",
    variant === "brand" && accent && "hover:brightness-95",
    variant === "panel" && "bg-panel text-ink hover:bg-panel-hover",
    variant === "paper" && "bg-paper text-ink shadow-[0_4px_20px_rgba(0,0,0,0.07)] hover:bg-panel",
    className,
  );
  const style = variant === "brand" && accent ? { background: accent } : undefined;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 shrink-0" strokeWidth={1.75} />}
    </>
  );

  return (
    <Button asChild className={classes} style={style}>
      <a href={href}>{content}</a>
    </Button>
  );
}

const navLinks = [
  { label: "Apps", href: "#apps" },
  { label: "Studio", href: "#studio" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-paper/70 text-ink backdrop-blur-xl backdrop-saturate-150">
      <nav className="relative mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:h-20 sm:px-8 lg:px-16">
        <div className="flex items-center gap-12">
          <Link href="/" aria-label="emptea home" className="inline-flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <ul className="hidden items-center gap-6 text-sm text-dim md:flex">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <MobileMenu links={navLinks} />
      </nav>
    </header>
  );
}

const footerCols = [
  {
    title: "Apps",
    links: apps.map((a) => ({ label: a.name, href: a.href ?? `#${a.id}` })),
  },
  {
    title: "Studio",
    links: [
      { label: "Contact", href: CONTACT },
      { label: "TikTok", href: "https://www.tiktok.com/@get.crank" },
      { label: "Instagram", href: "https://www.instagram.com/get.crank" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", href: "/terms-of-service" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "EULA", href: "/eula" },
      { label: "Support", href: "/support" },
    ],
  },
];

// Social profiles open in a new tab; the App Store link stays in-tab so iOS can hand it to the App Store app.
const newTab = (href: string) => /^https?:/.test(href) && !href.includes("apps.apple.com");

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] px-5 pb-8 md:px-10">
      <div className="grid grid-cols-2 gap-10 px-3 py-16 text-sm md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="emptea home" className="inline-flex min-h-11 items-center">
            <Wordmark className="text-2xl" />
          </Link>
          <p className="mt-3 text-dim">A small app studio in Switzerland.</p>
        </div>
        {footerCols.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col items-start">
            <p className="mb-3 text-dim">{col.title}</p>
            {col.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(newTab(l.href) ? { target: "_blank", rel: "noopener" } : {})}
                className="inline-flex min-h-10 items-center transition-colors hover:text-dim"
              >
                {l.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-5 pl-3 text-xs text-dim">
        <span>© 2026 emptea studios</span>
        <span>Made in Switzerland</span>
      </div>
      <p className="mt-6 pl-3 text-xs text-dim">
        Crank is on the App Store. friggy is coming soon. FlexMax is in the works, StepCity is an early concept.
      </p>
    </footer>
  );
}
