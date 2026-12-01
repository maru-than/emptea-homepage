import Image from "next/image";
import { Check } from "lucide-react";
import { APP_STORE, AppIcon, Mark, apps, appById } from "@/components/home/brand";
import { Footer, Nav, Pill } from "@/components/home/chrome";
import { Faq } from "@/components/home/faq";
import { AppRow, Container, MockCard, Panel, SectionTitle } from "@/components/home/feature";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Phone, Shot } from "@/components/home/phone";
import { StackedCards } from "@/components/home/stacked-cards";
import { StructuredData } from "@/components/home/structured-data";
import { cn } from "@/lib/utils";

/* ── data ────────────────────────────────────────────────────────── */

// Every real screen we have, alternating between apps so the row reads as a studio, not a single app.
const showcase = (() => {
  const lists = apps.map((a) => a.screens).filter((s) => s.length);
  const out: { src: string; alt: string }[] = [];
  for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) {
    for (const l of lists) if (l[i]) out.push(l[i]);
  }
  return out;
})();

const crank = appById("crank");

const sets = [
  { n: 1, w: "80 kg", r: "8", done: true },
  { n: 2, w: "80 kg", r: "8", done: true },
  { n: 3, w: "82.5 kg", r: "6", done: false },
];

// Each app's own plan; apps without a decided plan show where they stand instead.
const plans: Record<string, string> = {
  crank: "Crank Ultra",
  friggy: "friggy+",
};

const story: { who: string; lines: string[]; you?: boolean }[] = [
  {
    who: "emptea",
    lines: [
      "hey 👋 we're emptea, a small app studio in Switzerland.",
      "most apps want you to keep scrolling. we make the opposite: open it, do the thing, get back to your life.",
      "Crank is out. friggy, FlexMax and StepCity are next.",
    ],
  },
  { who: "you", lines: ["i'm in 🙌"], you: true },
];

/* ── page ────────────────────────────────────────────────────────── */

export default function Page() {
  return (
    <div className="bg-paper text-ink">
      <StructuredData />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />

      <main id="main">
        <Hero />

        <div className="flex flex-col gap-36 pt-28 md:gap-44 md:pt-36">
          {/* Showcase */}
          <Container className="reveal">
            <SectionTitle title="Designed with purpose." sub="Engineered with precision." />
            <Panel className="mt-14 md:mt-16">
              <Marquee
                duration={80}
                className="edge-fade overflow-hidden py-12"
                trackClassName="gap-6 pr-6 md:gap-8 md:pr-8"
              >
                {[0, 1].map((copy) =>
                  showcase.map((shot) => (
                    <div key={`${copy}-${shot.src}`} aria-hidden={copy === 1 || undefined}>
                      <Phone className="w-[190px] md:w-[220px]">
                        <Shot src={shot.src} alt={copy ? "" : shot.alt} sizes="220px" />
                      </Phone>
                    </div>
                  )),
                )}
              </Marquee>
            </Panel>
          </Container>

          {/* Apps */}
          <Container id="apps" className="scroll-mt-28">
            <SectionTitle title="one studio" sub={`${apps.length} apps, one idea`} className="reveal" />
            <StackedCards className="mt-14 gap-6 md:mt-16 md:gap-10">
              {apps.map((a, i) => (
                <AppRow key={a.id} app={a} flip={i % 2 === 1} />
              ))}
            </StackedCards>
          </Container>

          {/* How we build */}
          <Container id="studio" className="reveal scroll-mt-28">
            <SectionTitle title="how we build" sub="three rules, every app" />
            <StackedCards className="mx-auto mt-14 max-w-[760px] gap-4 md:mt-16">
              <Rule n={1} title="one job per app" body="lifting, cooking, stretching, walking. nothing on top.">
                <MockCard className="flex w-full max-w-[260px] flex-col gap-3">
                  {apps.map((a) => (
                    <div key={a.id} className="flex items-center gap-3">
                      <AppIcon app={a.id} className="w-9" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm">{a.name}</p>
                        <p className="truncate text-xs text-dim">{a.oneLiner}</p>
                      </div>
                    </div>
                  ))}
                </MockCard>
              </Rule>

              <Rule n={2} title="in and out" body="log the set, then put the phone down">
                <MockCard className="w-full max-w-[260px]">
                  <p className="mb-2 text-sm">Bench Press</p>
                  <ul className="flex flex-col gap-1.5 text-xs tabular-nums">
                    {sets.map((s) => (
                      <li key={s.n} className="flex items-center gap-3 rounded-xl bg-panel px-3 py-2">
                        <span className="w-3 text-dim">{s.n}</span>
                        <span className="flex-1">
                          {s.w} <span className="text-dim">×</span> {s.r}
                        </span>
                        <span
                          className={cn(
                            "flex size-4 items-center justify-center rounded-full",
                            s.done ? "text-white" : "ring-1 ring-inset ring-faint",
                          )}
                          style={s.done ? { background: crank.accent } : undefined}
                        >
                          {s.done && <Check className="size-2.5" strokeWidth={3.5} />}
                        </span>
                      </li>
                    ))}
                  </ul>
                </MockCard>
              </Rule>

              <Rule n={3} title="every app stands alone" body="no bundles, each paid app has its own plan">
                <MockCard className="w-full max-w-[260px]">
                  <ul className="flex flex-col gap-1.5 text-xs">
                    {apps.map((a) => (
                      <li key={a.id} className="flex items-center gap-3 rounded-xl bg-panel px-3 py-2">
                        <span className="size-2 shrink-0 rounded-full" style={{ background: a.accent }} />
                        <span className="flex-1">{a.name}</span>
                        <span className="text-dim">{plans[a.id] ?? a.status}</span>
                      </li>
                    ))}
                  </ul>
                </MockCard>
              </Rule>
            </StackedCards>
          </Container>

          {/* Story */}
          <Container className="reveal">
            <SectionTitle title="small studio" sub="big habits" />
            <div className="mx-auto mt-14 flex max-w-[640px] flex-col gap-6 md:mt-16">
              {story.map((m, i) => (
                <div key={i} className={cn("flex items-end gap-3", m.you && "flex-row-reverse")}>
                  {!m.you && (
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-panel text-brand">
                      <Mark className="size-4" />
                    </span>
                  )}
                  <div className={cn("flex min-w-0 flex-col gap-1.5", m.you ? "items-end" : "items-start")}>
                    <p className="px-1 text-xs text-dim">{m.who}</p>
                    {m.lines.map((line) => (
                      <p
                        key={line}
                        className={cn(
                          "max-w-[480px] rounded-[22px] px-4 py-2.5 text-sm leading-relaxed",
                          m.you ? "bg-[#007aff] text-white" : "bg-panel text-ink",
                        )}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>

          {/* FAQ */}
          <Container id="faq" className="reveal scroll-mt-28">
            <div className="mx-auto max-w-[760px]">
              <h2 className="text-heading">your questions, answered</h2>
              <div className="mt-10">
                <Faq />
              </div>
            </div>
          </Container>

          {/* CTA */}
          <Container className="reveal">
            <div className="relative mx-auto flex aspect-[4/5] max-w-[440px] flex-col justify-end overflow-hidden rounded-panel bg-night p-8 text-white sm:p-10">
              <Image src="/photos/crank-05.jpg" alt="" fill sizes="440px" className="object-cover object-bottom" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.75),rgba(0,0,0,0.3)_40%,transparent_65%)]" />
              <div className="relative flex flex-col items-start gap-6">
                <h2 className="text-balance text-[clamp(30px,3.6vw,40px)] leading-[1.1] tracking-[-0.04em]">
                  start today. thank yourself later.
                </h2>
                <Pill href={APP_STORE} accent={crank.button} arrow>
                  Get Crank
                </Pill>
              </div>
            </div>
          </Container>
        </div>
      </main>

      <div className="mt-24 md:mt-32">
        <Footer />
      </div>
    </div>
  );
}

function Rule({ n, title, body, children }: { n: number; title: string; body: string; children: React.ReactNode }) {
  return (
    <Panel className="grid items-center gap-8 p-6 sm:grid-cols-2 sm:gap-10 sm:p-10">
      <div className="flex justify-center">{children}</div>
      <div>
        <p className="text-sm text-dim">
          <span className="sr-only">Rule </span>
          {n}
        </p>
        <h3 className="mt-3 text-[24px] leading-tight tracking-[-0.03em]">{title}</h3>
        <p className="mt-1 text-sm text-dim">{body}</p>
      </div>
    </Panel>
  );
}
