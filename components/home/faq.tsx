import { Plus } from "lucide-react";

// Answers stick to what each app's own listing or repo states. No prices: they show in the apps.
const questions = [
  {
    q: "What is emptea?",
    a: "A small app studio in Switzerland. We make focused iPhone apps for your body, mind and soul, each one built to do its job and let you get back to your day.",
  },
  {
    q: "Which apps can I download today?",
    a: "Crank, the workout tracker, is on the App Store. friggy is coming soon. FlexMax is in the works, and StepCity is an early concept.",
  },
  {
    q: "Does one subscription cover every app?",
    a: "No, there are no bundles. Each paid app has its own subscription: Crank Ultra covers Crank, and friggy+ covers friggy.",
  },
  {
    q: "How much does Crank cost?",
    a: "Crank Ultra is one plan with everything in it. It's a yearly subscription, with a free trial for eligible new subscribers, or a one-time lifetime purchase. Current prices show in the app.",
  },
  {
    q: "What is friggy?",
    a: "Snap your fridge, shelf or counter and friggy suggests three recipes from what you have, with step timers while you cook and a log of every plate. Three free scans a week, friggy+ for more.",
  },
  {
    q: "What are FlexMax and StepCity?",
    a: "FlexMax is a stretching guide we're building: a stretch of the day, routines by goal and flexibility tests, with no account needed. StepCity (a working title) is an early concept for a game where your real steps become coins for building a pixel city. Nothing is playable yet.",
  },
  {
    q: "Which devices are supported?",
    a: "Our apps are made for iPhone. Crank and friggy need iOS 26 or later.",
  },
];

export function Faq() {
  return (
    <div className="flex flex-col border-t border-hairline">
      {questions.map((item) => (
        <details key={item.q} className="faq group border-b border-hairline">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-sm transition-colors hover:text-dim focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
            {item.q}
            <Plus className="faq-plus size-4 shrink-0 text-dim transition-transform duration-300" strokeWidth={1.5} />
          </summary>
          <p className="max-w-[640px] pb-6 text-sm leading-relaxed text-dim">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
