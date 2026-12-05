import type { Metadata } from "next";
import Link from "next/link";
import {
  Item,
  LegalBody,
  LegalHeader,
  LegalIntro,
  LegalSection,
  List,
  MailLink,
  P,
} from "@/components/legal";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Get help with Crank, friggy, Beast Wars and the other apps published by emptea studios.",
  alternates: { canonical: "/support" },
};

const link = "font-medium text-blue-700 underline underline-offset-4";

export default function SupportPage() {
  return (
    <>
      <LegalHeader eyebrow="Help" title="Support" updated="December 2026" />

      <LegalBody>
        <LegalIntro>
          Questions, bugs, or feedback about Crank, friggy, Beast Wars, or any other emptea
          app? Email us. A person reads every message.
        </LegalIntro>

        <LegalSection title="Contact">
          <P>
            Email <MailLink />. For a bug, tell us which app you use, your
            iPhone model, and your iOS version, and what happened right before
            it went wrong. A screenshot helps.
          </P>
        </LegalSection>

        <LegalSection title="friggy" id="friggy">
          <List>
            <Item>
              <strong className="font-medium text-foreground">
                Free scans
              </strong>{" "}
              — friggy includes 3 fridge scans per week. friggy+ lifts that
              limit.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Manage or cancel friggy+
              </strong>{" "}
              — in your iPhone&apos;s Settings → your name → Subscriptions. On a
              new iPhone, tap &ldquo;Restore purchases&rdquo; on the friggy+
              screen.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Report or block
              </strong>{" "}
              — press and hold a post in &ldquo;cooked today.&rdquo;, then
              choose Report or Block. Reported posts are hidden right away and
              reviewed within 24 hours. You can also email us.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Delete your account
              </strong>{" "}
              — Profile → Settings → Delete account. Your log, photos, and
              shared plates are deleted for good. Cancel a subscription
              separately.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Allergies and food safety
              </strong>{" "}
              — recipes are AI-generated suggestions. Always check ingredients
              for allergens and cook food through.
            </Item>
          </List>
        </LegalSection>

        <LegalSection title="Beast Wars" id="beast-wars">
          <List>
            <Item>
              <strong className="font-medium text-foreground">
                How a round works
              </strong>{" "}
              — you bid Shards on a beast, an armor and a gun in three live
              auctions, then you play the fight yourself: move, jump, fire. The
              TUTORIAL card in the lobby walks you through it.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">Shards</strong>{" "}
              — Shards are play money. You win them in fights, from levels,
              quests and the daily calendar. They cannot be bought with real
              money, and Beast Wars has no in-app purchases.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Playing online
              </strong>{" "}
              — sign in to Game Center in your iPhone&apos;s Settings. In the
              lobby, open ONLINE: FIND RIVAL fights another player&apos;s last
              fighter; CREATE CODE gives you a 5-digit code a friend enters with
              ENTER CODE to fight you live; FRIENDS invites your Game Center
              friends. A live match needs both iPhones online; if one leaves or
              loses the connection, the other wins.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Leaderboards
              </strong>{" "}
              — the RANKING tab shows trophies and online wins, for everyone or
              your friends. They need Game Center.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Start over or delete your data
              </strong>{" "}
              — your progress lives only on your iPhone: deleting the app
              deletes it. To remove your leaderboard scores, email us with your
              Game Center nickname, or sign out of Game Center.
            </Item>
            <Item>
              <strong className="font-medium text-foreground">
                Beta testers
              </strong>{" "}
              — take a screenshot while playing and tap Share Beta Feedback, or
              open TestFlight, choose Beast Wars and tap Send Beta Feedback. A
              build runs for 90 days; install the newest one from TestFlight.
            </Item>
          </List>
        </LegalSection>

        <LegalSection title="Legal">
          <P>
            Read our{" "}
            <Link href="/terms-of-service" className={link}>
              Terms of Service
            </Link>
            ,{" "}
            <Link href="/privacy-policy" className={link}>
              Privacy Policy
            </Link>
            , and{" "}
            <Link href="/eula" className={link}>
              End User License Agreement
            </Link>
            .
          </P>
        </LegalSection>
      </LegalBody>
    </>
  );
}
