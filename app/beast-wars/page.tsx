import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { BetaFilm, INVITE, JOIN, TESTFLIGHT } from "@/components/beast-wars/film";
import { Footer, Pill } from "@/components/home/chrome";

const SITE = "https://emptea.xyz";
const URL = `${SITE}/beast-wars`;
const title = "Beast Wars beta: bid on a beast, then fight it yourself";
const description =
  "Join the Beast Wars beta on iPhone. Bid on a beast, an armor and a gun in three live auctions, then play the 60-second fight yourself. Free through Apple's TestFlight: download TestFlight, open your invite, install.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "Beast Wars",
    "Beast Wars beta",
    "Beast Wars TestFlight",
    "iPhone game beta",
    "TestFlight beta",
    "auction fighting game",
    "beast fighting game iOS",
    "emptea",
  ],
  alternates: { canonical: "/beast-wars" },
  openGraph: { type: "website", url: URL, siteName: "emptea", title, description, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  itunes: { appId: "899247664" }, // TestFlight: iOS Safari offers it in the Smart App Banner
};

const steps = [
  { name: "Download TestFlight", text: "Install Apple's free TestFlight app from the App Store on your iPhone.", url: TESTFLIGHT },
  {
    name: "Open your invite in Safari",
    text: "Open the Beast Wars invite link in Safari on the same iPhone and tap View in TestFlight.",
    url: JOIN,
  },
  { name: "Install Beast Wars", text: "In TestFlight, accept the invite and tap Install. New builds arrive there too.", url: JOIN },
  { name: "Play", text: "Open Beast Wars, bid on a beast, an armor and a gun, then fight.", url: URL },
];

// Facts from the game's own repo (rules and design notes). Keep claims to what the beta build does.
const questions = [
  {
    q: "What is Beast Wars?",
    a: "Beast Wars is an iPhone game by emptea. Each round you bid on a beast, an armor and a gun in three live auctions with a stake of 20 Shards, then the two beasts fight and you play the fight yourself: move, jump and fire, side view, 60 seconds.",
  },
  {
    q: "How do I join the Beast Wars beta?",
    a: "Download Apple's free TestFlight app, open your Beast Wars invite link in Safari on your iPhone, tap View in TestFlight, then accept and install. The beta then shows up on your Home Screen with an orange dot.",
  },
  {
    q: "Is the beta free?",
    a: "Yes. TestFlight and the Beast Wars beta are free. Shards, the game's currency, are earned by playing: what you don't spend at auction stays yours, and a win pays a prize.",
  },
  {
    q: "What do I need?",
    a: "An iPhone with TestFlight and an invite. Each beta build runs for 90 days; newer builds arrive in TestFlight.",
  },
  {
    q: "What is in the beta?",
    a: "Six beasts (Sharkbear, Frostbite, Rhinorilla, Scorchbull, Eagaroo and Stingape), four armors and four guns in the elements frost, magma, storm and stone, a tutorial round, and rivals that get harder the more you win.",
  },
  {
    q: "How do I send feedback?",
    a: "Take a screenshot in the game and TestFlight offers to send it to us with a note. You can also write to emptea.studios@gmail.com.",
  },
];

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#page`,
      url: URL,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${URL}#game` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "emptea", item: SITE },
          { "@type": "ListItem", position: 2, name: "Beast Wars beta", item: URL },
        ],
      },
    },
    {
      "@type": ["VideoGame", "MobileApplication"],
      "@id": `${URL}#game`,
      name: "Beast Wars",
      alternateName: "Beast Wars: Bid & Fight",
      description: questions[0].a,
      url: URL,
      image: `${URL}/opengraph-image.png`,
      genre: ["Fighting", "Auction", "Strategy"],
      gamePlatform: "iOS",
      operatingSystem: "iOS",
      applicationCategory: "GameApplication",
      playMode: "SinglePlayer",
      author: { "@id": `${SITE}/#org` },
      publisher: { "@id": `${SITE}/#org` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: JOIN },
    },
    {
      "@type": "HowTo",
      "@id": `${URL}#howto`,
      name: "How to join the Beast Wars beta on iPhone",
      description: "Install TestFlight, open the invite in Safari, install Beast Wars.",
      totalTime: "PT3M",
      tool: [{ "@type": "HowToTool", name: "iPhone" }, { "@type": "HowToTool", name: "TestFlight" }],
      step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, ...s })),
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: questions.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function BetaPage() {
  return (
    <div className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

      <main>
        <BetaFilm />

        <section aria-labelledby="ready" className="px-6 pt-8 pb-24 text-center">
          <h2 id="ready" className="text-heading text-balance">
            Ready? <span className="block text-faint">Three taps to the fight.</span>
          </h2>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Pill href={TESTFLIGHT} variant="panel" className="w-full max-w-72 justify-center sm:w-auto">
              1 · Download TestFlight
            </Pill>
            <Pill href={JOIN} arrow className="w-full max-w-72 justify-center sm:w-auto">
              2 · {INVITE ? "Join the beta" : "Ask for an invite"}
            </Pill>
          </div>
          <p className="mx-auto mt-6 max-w-sm text-balance text-sm text-dim">
            Open this page on your iPhone. Each build runs for 90 days; new ones arrive in TestFlight.
          </p>
        </section>

        <section aria-labelledby="faq" className="mx-auto max-w-[720px] px-6 pb-24">
          <h2 id="faq" className="text-title mb-6">
            Questions
          </h2>
          <div className="flex flex-col border-t border-hairline">
            {questions.map((item) => (
              <details key={item.q} className="faq group border-b border-hairline">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-sm transition-colors hover:text-dim focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                  <h3>{item.q}</h3>
                  <Plus className="faq-plus size-4 shrink-0 text-dim transition-transform duration-300" strokeWidth={1.5} />
                </summary>
                <p className="max-w-[640px] pb-6 text-sm leading-relaxed text-dim">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
