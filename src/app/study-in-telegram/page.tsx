import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withAiMetadata } from "@/lib/llm-meta";
import { leafPageTitle } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { btnPrimary, btnSecondary, cx, btnFocus } from "@/lib/ui-button-classes";
import { StudyBotDemo } from "./study-bot-demo";
import "./study.css";

const BOT_HANDLE = "@uniprep2go_bot";
const BOT_URL = "https://t.me/uniprep2go_bot";

const directAnswer =
  "UniPrep2Go buyers can study their deck as flashcards inside Telegram with @uniprep2go_bot. No Anki setup, no laptop and no paid iPhone app: the bot shows each card, you rate how well you knew it, and spaced repetition schedules the next review. We keep the cards updated.";

const ankiPath = [
  { step: "Install Anki on a laptop and import the .apkg file", time: "7 min" },
  { step: "Create a free AnkiWeb account and sync", time: "5 min" },
  { step: "Install the phone app: AnkiMobile is paid on iPhone, AnkiDroid is free", time: "3 min" },
  { step: "When the deck is updated, download and import it again", time: "each update" },
] as const;

const botPath = [
  { step: `Open ${BOT_HANDLE} in Telegram and press Start`, time: "10 s" },
  { step: "Connect your purchase once. Your decks appear in the chat", time: "30 s" },
  { step: "Updates arrive on their own, and your progress stays", time: "automatic" },
] as const;

const intervals = [
  { when: "Today", what: "You see the card for the first time and rate yourself." },
  { when: "Tomorrow", what: "It comes back once, while it is still fresh." },
  { when: "Day 4", what: "Answered well, so the gap gets longer." },
  { when: "Day 11", what: "Longer again. Weak cards would have come back sooner." },
  { when: "Day 30", what: "By now the answer is in long-term memory." },
] as const;

const faqs = [
  {
    question: "Do I need to know what Anki is?",
    answer:
      "No. Anki is an app that shows flashcards at growing intervals so you remember them longer. The bot uses the same method. You only see a question, tap Show answer and say how well you knew it.",
  },
  {
    question: "Is the bot included with my deck?",
    answer:
      "Yes. If you bought a UniPrep2Go deck, you can study the same cards in the bot. You keep your .apkg file as well, so you can still use Anki if you prefer it.",
  },
  {
    question: "Which decks are in the bot?",
    answer:
      "The decks you bought. Each one appears as a separate course in the chat, with its own daily reviews and progress.",
  },
  {
    question: "What happens when a deck is updated?",
    answer:
      "Changed cards are replaced in the bot automatically and your progress on the other cards stays. In Anki you would download the new file and import it again.",
  },
  {
    question: "How long does a daily session take?",
    answer:
      "Usually 5 to 15 minutes. The bot tells you how many cards are due and roughly how long they will take before you start, and you choose the time of the daily reminder.",
  },
  {
    question: "Can I use Anki and the bot at the same time?",
    answer:
      "Yes, but progress is tracked separately in each one. Most people pick one and stay with it.",
  },
  {
    question: "What does the bot know about me?",
    answer:
      "Your Telegram name, which decks you bought and how you answered the cards. It does not read your other chats.",
  },
] as const;

export const metadata: Metadata = withAiMetadata(
  {
    title: leafPageTitle("Study Your Deck in Telegram | Flashcards Without Anki Setup"),
    description: directAnswer,
    alternates: { canonical: "/study-in-telegram" },
    openGraph: {
      title: "Study the deck you bought, right in Telegram",
      description: directAnswer,
      url: "/study-in-telegram",
      type: "article",
    },
  },
  {
    aiDescription: directAnswer,
    aiCategory: "flashcards;telegram;spaced-repetition",
    path: "/study-in-telegram",
  },
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteConfig.url}/study-in-telegram#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const botBtn = cx(btnPrimary, "gap-2");

function BotChrome({ time, children, short = true }: { time: string; children: React.ReactNode; short?: boolean }) {
  return (
    <div className={cx("tg-phone", short && "tg-short")} role="img" aria-label="Telegram bot screen">
      <div className="tg-screen">
        <div className="tg-status">
          <span>{time}</span>
          <span className="tg-status-icons" aria-hidden="true">
            <i className="tg-sig"><b /><b /><b /><b /></i>
            <i className="tg-bat" />
          </span>
        </div>
        <div className="tg-head">
          <span className="tg-back" aria-hidden="true" />
          <span className="tg-ava" aria-hidden="true">U</span>
          <span>
            <span className="tg-name">UniPrep2Go</span>
            <span className="tg-sub">bot</span>
          </span>
        </div>
        <div className="tg-chat">{children}</div>
        <div className="tg-input" aria-hidden="true">
          <span className="tg-circle" />
          <span className="tg-field">Message</span>
          <span className="tg-circle" />
        </div>
      </div>
    </div>
  );
}

export default function StudyInTelegramPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader cta={{ href: BOT_URL, label: "Open the bot" }} />

      <article id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
            <div>
              <h1 className="max-w-[13em] text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-[3.6rem]">
                Study the deck you bought, right in Telegram.
              </h1>
              <p className="mt-6 max-w-[34em] text-lg leading-8 text-muted">
                No Anki setup, no laptop, no paid iPhone app. Open the bot, and your cards are waiting in the
                chat. Tap to see the answer, say how well you knew it, and the bot decides when to show the card
                again. We keep the deck current, so you never re-download anything.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className={botBtn} href={BOT_URL} rel="noopener noreferrer" target="_blank">
                  Open {BOT_HANDLE}
                </a>
                <a className={btnSecondary} href="#how">
                  How it works
                </a>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                Included with every UniPrep2Go deck. You keep the .apkg file too.
              </p>
            </div>

            <div>
              <StudyBotDemo />
              <p className="mt-4 text-center text-sm text-muted">
                Try it here: tap Show answer, then rate yourself.
              </p>
            </div>
          </div>
        </section>

        {/* Two paths */}
        <section id="how" className="border-b border-line bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-20">
            <h2 className="max-w-2xl text-3xl leading-tight text-balance sm:text-4xl">
              Same cards, two ways to get to the first one
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
              Anki is excellent, but getting it running takes a laptop, two accounts and a paid app on iPhone.
              The bot skips all of that.
            </p>

            <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
              <div className="bg-paper p-6 sm:p-8">
                <h3 className="text-xl">With the Anki app</h3>
                <ol className="mt-6 divide-y divide-line border-y border-line">
                  {ankiPath.map((item) => (
                    <li className="flex items-baseline justify-between gap-6 py-3.5" key={item.step}>
                      <span className="leading-6">{item.step}</span>
                      <span className="shrink-0 text-sm text-muted">{item.time}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm leading-6 text-muted">
                  About 15 minutes and a laptop before the first card. AnkiMobile costs $24.99 on the US App
                  Store.
                </p>
              </div>
              <div className="bg-white p-6 sm:p-8">
                <h3 className="text-xl">In the Telegram bot</h3>
                <ol className="mt-6 divide-y divide-line border-y border-line">
                  {botPath.map((item) => (
                    <li className="flex items-baseline justify-between gap-6 py-3.5" key={item.step}>
                      <span className="leading-6">{item.step}</span>
                      <span className="shrink-0 text-sm font-semibold text-navy">{item.time}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm leading-6 text-muted">
                  Under a minute, on the phone you already have. Nothing to install.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Spaced repetition */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-20">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <h2 className="text-3xl leading-tight text-balance sm:text-4xl">
                Never used flashcards like this? You don’t need to learn anything.
              </h2>
              <p className="text-lg leading-8 text-muted">
                The method is called spaced repetition. Each card comes back just before you would forget it.
                Know it well, and the gap grows. Miss it, and it returns sooner. You spend your time on what you
                don’t know yet.
              </p>
            </div>

            <div className="sr-track mt-14" aria-label="Example review schedule for one card">
              {intervals.map((item, i) => (
                <div className={cx("sr-step", i === 0 && "sr-now")} key={item.when}>
                  <p className="font-serif text-xl">{item.when}</p>
                  <p className="mt-1 text-[15px] leading-6 text-muted">{item.what}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">One card’s schedule when you answer Good each time. Intervals vary by card.</p>
          </div>
        </section>

        {/* A day with the bot */}
        <section className="border-b border-line bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-20">
            <h2 className="max-w-2xl text-3xl leading-tight text-balance sm:text-4xl">
              A few minutes a day, at a time you pick
            </h2>
            <div className="mt-12 grid gap-12 lg:grid-cols-3">
              <figure>
                <BotChrome time="8:00">
                  <div className="tg-msg in">
                    Good morning. <strong>CFA Level 1</strong>: 14 cards due, about 7 minutes.
                    <span className="tg-time">8:00</span>
                  </div>
                  <div className="tg-kb tg-kb-2">
                    <span>Start now</span>
                    <span>Remind me at 13:00</span>
                  </div>
                </BotChrome>
                <figcaption className="mt-5">
                  <span className="block font-semibold">A reminder, not a nag</span>
                  <span className="mt-1 block text-[15px] leading-6 text-muted">
                    One message at the time you choose, with how many cards are due and how long they take.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <BotChrome time="8:01">
                  <div className="tg-card-wrap">
                    <div className="tg-msg in tg-card">
                      <span className="tg-topic">
                        <span>Ethics</span>
                        <span>3 of 14</span>
                      </span>
                      <span className="tg-front">How many Standards of Professional Conduct are there?</span>
                      <span className="tg-back-side">Seven, from I Professionalism to VII Responsibilities as a CFA Institute Member or CFA Candidate.</span>
                      <span className="tg-time">8:01</span>
                    </div>
                    <div className="tg-kb tg-kb-4">
                      <span>Again</span>
                      <span>Hard</span>
                      <span>Good</span>
                      <span>Easy</span>
                    </div>
                  </div>
                </BotChrome>
                <figcaption className="mt-5">
                  <span className="block font-semibold">One card at a time</span>
                  <span className="mt-1 block text-[15px] leading-6 text-muted">
                    Question first. Answer when you’re ready. Four buttons tell the bot how well you knew it.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <BotChrome time="Sun">
                  <div className="tg-msg in" style={{ maxWidth: "94%" }}>
                    <strong>Your week in CFA Level 1</strong>
                    <br />
                    96 reviews on 6 of 7 days. 41 days until your exam.
                    <div className="tg-bars">
                      <div><span>Ethics</span><span>82%</span><s style={{ "--w": "82%" } as React.CSSProperties} /></div>
                      <div><span>Quantitative Methods</span><span>64%</span><s style={{ "--w": "64%" } as React.CSSProperties} /></div>
                      <div><span>Fixed Income</span><span>47%</span><s style={{ "--w": "47%" } as React.CSSProperties} /></div>
                      <div><span>Derivatives</span><span>21%</span><s style={{ "--w": "21%" } as React.CSSProperties} /></div>
                    </div>
                    <span className="tg-time">19:00</span>
                  </div>
                </BotChrome>
                <figcaption className="mt-5">
                  <span className="block font-semibold">Progress by topic</span>
                  <span className="mt-1 block text-[15px] leading-6 text-muted">
                    A short weekly summary shows which topics you have under control and which need time.
                  </span>
                </figcaption>
              </figure>
            </div>
            <p className="mt-10 text-sm text-muted">Screens show an example study week. Numbers are illustrative.</p>
          </div>
        </section>

        {/* Updates */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:items-center lg:py-20">
            <div>
              <h2 className="text-3xl leading-tight text-balance sm:text-4xl">
                Always the current version of your deck
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted">
                Exam outlines change, and we revise cards when they do. In the bot, revised cards replace the old
                ones automatically and your progress on everything else stays where it was. No new file, no
                re-import, no duplicates.
              </p>
            </div>
            <div className="rounded-md border border-line bg-white">
              <div className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-4">
                <p className="font-semibold">Deck updated</p>
                <p className="text-sm text-muted">Example message</p>
              </div>
              <ul className="divide-y divide-line px-5 text-[15px]">
                <li className="flex justify-between gap-4 py-3"><span>Cards revised for the new exam outline</span><span className="text-muted">12</span></li>
                <li className="flex justify-between gap-4 py-3"><span>New cards added</span><span className="text-muted">8</span></li>
                <li className="flex justify-between gap-4 py-3"><span>Cards retired</span><span className="text-muted">3</span></li>
                <li className="flex justify-between gap-4 py-3"><span>Your progress on other cards</span><span className="font-semibold text-navy">Kept</span></li>
              </ul>
              <p className="border-t border-line px-5 py-4 text-sm leading-6 text-muted">
                Revised cards come back as new so you learn the current version.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-line bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:py-20">
            <h2 className="text-3xl leading-tight sm:text-4xl">Questions</h2>
            <dl className="divide-y divide-line border-y border-line">
              {faqs.map((faq) => (
                <div className="py-5" key={faq.question}>
                  <dt className="text-lg font-semibold">{faq.question}</dt>
                  <dd className="mt-2 max-w-[40em] leading-7 text-muted">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-navy text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:py-20">
            <div>
              <h2 className="max-w-[18em] text-3xl leading-tight text-balance text-white sm:text-4xl">
                Bought a deck? Your first card is one tap away.
              </h2>
              <p className="mt-4 max-w-[36em] text-lg leading-8 text-white/75">
                Open the bot, press Start and connect your purchase. Haven’t picked a deck yet?{" "}
                <Link className={cx("underline underline-offset-4 hover:text-white", btnFocus)} href="/decks">
                  Browse the decks
                </Link>
                .
              </p>
            </div>
            <a
              className={cx(
                "inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-white px-6 py-3 text-base font-semibold text-navy transition hover:bg-paper",
                btnFocus,
              )}
              href={BOT_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open {BOT_HANDLE}
            </a>
          </div>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}
