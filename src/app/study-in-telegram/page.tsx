import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withAiMetadata } from "@/lib/llm-meta";
import { fitMetaDescription, leafPageTitle } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import {
  btnPrimary,
  btnSecondary,
  cx,
  btnFocus,
} from "@/lib/ui-button-classes";
import deckData from "@/data/study/cfa-level-1-anki-deck.json";
import { studyManifestDecks } from "@/lib/study/deck-manifest";
import { PREVIEW_CARDS_PER_TOPIC } from "@/lib/study/deck-store";
import {
  EXAM_PASS_CHECKOUT_BUTTON,
  EXAM_PASS_PRICE_USD,
} from "@/lib/mock-exams/exam-pass-buyer";
import {
  NEW_CARDS_PER_DAY,
  MASTERED_INTERVAL_DAYS,
} from "@/lib/study/scheduler";
import { MiniAppDemo } from "./mini-app-demo";
import { MiniAppFrame } from "./mini-app-frame";
import "./study.css";

const BOT_HANDLE = "@uniprep2go_bot";
const BOT_URL = "https://t.me/uniprep2go_bot";

const deck = deckData as {
  title: string;
  cards: { topic: string; formula?: string }[];
};
const TOTAL = deck.cards.length;
const topicCounts = [
  ...deck.cards.reduce(
    (m, c) => m.set(c.topic, (m.get(c.topic) ?? 0) + 1),
    new Map<string, number>(),
  ),
];
const PREVIEW_TOTAL = topicCounts.length * PREVIEW_CARDS_PER_TOPIC;
const FORMULA_CARDS = deck.cards.filter((c) => c.formula).length;

const botDecks = studyManifestDecks();
const deckListLine = botDecks.map((d) => `${d.title} (${d.cardCount} cards)`).join("; ");

const metaDescription = fitMetaDescription(
  `Study Exam Pass flashcards in Telegram (@uniprep2go_bot): swipe to review, free preview per topic, then unlock the full deck with Exam Pass (${EXAM_PASS_PRICE_USD} USD, lifetime per exam).`,
);

const directAnswer = `Study UniPrep2Go Exam Pass decks as flashcards inside Telegram (@uniprep2go_bot). Open the bot and tap Open flashcards: swipe right if you knew a card and left to see it again. Preview users get ${PREVIEW_CARDS_PER_TOPIC} cards per topic; Exam Pass buyers (${EXAM_PASS_PRICE_USD} USD, lifetime per exam) unlock every card for exams they own. Decks in the bot today: ${deckListLine}.`;

const botPath = [
  { step: `Open ${BOT_HANDLE} in Telegram and press Start`, time: "10 s" },
  {
    step: "Tap Open flashcards. The cards open inside Telegram",
    time: "instant",
  },
  {
    step: "Progress saves to your Telegram account, on phone and desktop",
    time: "automatic",
  },
] as const;

const intervals = [
  {
    when: "Today",
    what: "First time you see the card. You swipe right: you knew it.",
  },
  { when: "Tomorrow", what: "It comes back once, while it is still fresh." },
  { when: "Day 4", what: "Known again, so the gap grows to three days." },
  {
    when: "Day 12",
    what: "Eight days later. A miss would have reset it to minutes.",
  },
  {
    when: "Day 32",
    what: `Twenty days. From ${MASTERED_INTERVAL_DAYS} days on, the card counts as mastered.`,
  },
] as const;

const faqs = [
  {
    question: "Which decks can I study in Telegram?",
    answer: `Only exams whose deck is loaded in the bot: ${deckListLine}. We add decks when their Anki content is exported for the Mini App — we do not list exams here unless they are actually in @uniprep2go_bot.`,
  },
  {
    question: "What can I study for free?",
    answer: `Every loaded deck offers a preview: ${PREVIEW_CARDS_PER_TOPIC} cards per topic. Exam Pass (${EXAM_PASS_CHECKOUT_BUTTON}) unlocks all cards for that exam in Telegram, on-site mocks, and the .apkg download when the SKU includes a deck.`,
  },
  {
    question: "What happens when I swipe left?",
    answer:
      "The card comes back a few cards later in the same session and again in about 10 minutes. Cards you miss grow their intervals more slowly afterwards, so weak spots get more reviews.",
  },
  {
    question: "How long is a session?",
    answer: `A session holds every card that is due plus up to ${NEW_CARDS_PER_DAY} new ones. That is usually 5 to 15 minutes. When it ends you can stop or take the next batch.`,
  },
  {
    question: "What happens when the deck is updated?",
    answer:
      "The app loads the current cards each time you open it, so you always study the latest version. Progress is stored per card, so it stays where it was.",
  },
  {
    question: "I already study the .apkg file in Anki. Can I use both?",
    answer:
      "Yes, but progress is tracked separately in each one. Most people pick one and stay with it.",
  },
  {
    question: "What does the app know about me?",
    answer:
      "Telegram passes your account id and name so we can check the request really comes from you. Your review history is kept in Telegram’s cloud storage for the bot. The app cannot read your chats.",
  },
] as const;

export const metadata: Metadata = withAiMetadata(
  {
    title: leafPageTitle("Telegram Exam Pass flashcards | UniPrep2Go"),
    description: metaDescription,
    alternates: { canonical: "/study-in-telegram" },
    openGraph: {
      title: "Exam Pass flashcards in Telegram",
      description: metaDescription,
      url: "/study-in-telegram",
      type: "article",
    },
  },
  {
    aiDescription: directAnswer,
    aiCategory: "flashcards;telegram;spaced-repetition;cfa",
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

export default function StudyInTelegramPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader cta={{ href: BOT_URL, label: "Open the bot" }} />

      <article id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
            <div>
              <h1 className="max-w-[13em] text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-[3.6rem]">
                Exam Pass flashcards, right in Telegram.
              </h1>
              <p className="mt-6 max-w-[34em] text-lg leading-8 text-muted">
                Open the bot and the cards open inside Telegram. Tap a card to
                see the answer, swipe right if you knew it and left if you
                didn’t. The app works out when each card should come back.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className={botBtn}
                  href={BOT_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Open {BOT_HANDLE}
                </a>
                <a className={btnSecondary} href="#how">
                  How it works
                </a>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                {botDecks.length} deck{botDecks.length === 1 ? "" : "s"} in the bot
                today. Preview {PREVIEW_CARDS_PER_TOPIC} cards per topic;{" "}
                {EXAM_PASS_CHECKOUT_BUTTON} unlocks mocks, flips, download, and
                Telegram study for that exam.
              </p>
            </div>

            <div>
              <MiniAppDemo />
              <p className="mt-4 text-center text-sm text-muted">
                Real cards from the deck. Tap the card, then swipe it or use the
                buttons.
              </p>
            </div>
          </div>
        </section>

        {/* Start */}
        <section id="how" className="border-b border-line bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
            <div>
              <h2 className="text-3xl leading-tight text-balance sm:text-4xl">
                From the bot to the first card in seconds
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted">
                Nothing to install and no account to create. It runs inside the
                Telegram you already have, on phone and desktop.
              </p>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {botPath.map((item, i) => (
                <li
                  className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-4 py-4"
                  key={item.step}
                >
                  <span className="font-serif text-xl text-navy">{i + 1}</span>
                  <span className="text-lg leading-7">{item.step}</span>
                  <span className="shrink-0 text-sm font-semibold text-navy">
                    {item.time}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Spaced repetition */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-20">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <h2 className="text-3xl leading-tight text-balance sm:text-4xl">
                Never used flashcards like this? You don’t need to learn
                anything.
              </h2>
              <p className="text-lg leading-8 text-muted">
                The method is called spaced repetition. Each card comes back
                just before you would forget it. Swipe right and the gap grows.
                Swipe left and the card returns in minutes. You spend your time
                on what you don’t know yet.
              </p>
            </div>

            <div
              className="sr-track mt-14"
              aria-label="Example review schedule for one card"
            >
              {intervals.map((item, i) => (
                <div
                  className={cx("sr-step", i === 0 && "sr-now")}
                  key={item.when}
                >
                  <p className="font-serif text-xl">{item.when}</p>
                  <p className="mt-1 text-[15px] leading-6 text-muted">
                    {item.what}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">
              One card’s schedule when you swipe right each time. Cards you have
              missed before grow more slowly.
            </p>
          </div>
        </section>

        {/* Screens */}
        <section className="border-b border-line bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-20">
            <h2 className="max-w-2xl text-3xl leading-tight text-balance sm:text-4xl">
              Three screens, nothing to configure
            </h2>
            <div className="mt-12 grid gap-12 lg:grid-cols-3">
              <figure>
                <MiniAppFrame
                  short
                  label="Study app home screen with cards due and progress by topic"
                >
                  <div className="sa-home">
                    <div className="sa-kicker">Flashcards</div>
                    <div className="sa-title">CFA Level 1</div>
                    <div className="sa-stats">
                      <div>
                        <b>12</b>
                        <span>Due now</span>
                      </div>
                      <div>
                        <b>214</b>
                        <span>New</span>
                      </div>
                      <div>
                        <b>41</b>
                        <span>Mastered</span>
                      </div>
                    </div>
                    <div className="sa-section">Topics</div>
                    <div className="sa-list">
                      {[
                        ["Ethics", 44, 21],
                        ["Quantitative Methods", 18, 7],
                        ["Economics", 11, 4],
                        ["Financial Statement Analysis", 20, 6],
                        ["Corporate Issuers", 9, 3],
                      ].map(([name, seen, mastered]) => {
                        const total =
                          topicCounts.find(([t]) => t === name)?.[1] ?? 1;
                        return (
                          <div className="sa-topic" key={name}>
                            <div className="sa-topic-row">
                              <span>{name}</span>
                              <span>
                                {seen} / {total}
                              </span>
                            </div>
                            <div className="sa-bar">
                              <i
                                className="seen"
                                style={{
                                  width: `${(Number(seen) / total) * 100}%`,
                                }}
                              />
                              <i
                                className="mastered"
                                style={{
                                  width: `${(Number(mastered) / total) * 100}%`,
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="sa-cta">
                    <span className="sa-btn ma-fake-btn">
                      Start session · 27 cards
                    </span>
                  </div>
                </MiniAppFrame>
                <figcaption className="mt-5">
                  <span className="block font-semibold">What’s due today</span>
                  <span className="mt-1 block text-[15px] leading-6 text-muted">
                    Cards due for review, new cards left and how far you are in
                    each of the {topicCounts.length} topics.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <MiniAppFrame
                  short
                  label="A card with the answer shown and the Again and Know buttons"
                >
                  <div className="sa-top">
                    <div className="sa-progress">
                      <i style={{ width: "30%" }} />
                    </div>
                    <span className="sa-left">9 / 27</span>
                  </div>
                  <div className="sa-stage">
                    <div
                      className="sa-card flipped"
                      style={{ transform: "translateX(26px) rotate(1.2deg)" }}
                    >
                      <div className="sa-stamp know" style={{ opacity: 0.85 }}>
                        Know
                      </div>
                      <div className="sa-card-head">
                        <span>Fixed Income</span>
                        <span>Review</span>
                      </div>
                      <div className="sa-card-body">
                        <div className="sa-front">
                          A 5-year bond pays a 6% annual coupon. The market
                          discount rate is 5%. Why is it above par?
                        </div>
                        <div className="sa-answer">
                          Its coupon (6%) exceeds the market discount rate (5%),
                          so investors pay a premium: 104.33 per 100 of par.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="sa-actions">
                    <span className="sa-act again">Again</span>
                    <span className="sa-act know">Know</span>
                  </div>
                </MiniAppFrame>
                <figcaption className="mt-5">
                  <span className="block font-semibold">
                    One card at a time
                  </span>
                  <span className="mt-1 block text-[15px] leading-6 text-muted">
                    Question first. Tap for the answer, the formula, an example
                    and the common mistake. Then swipe.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <MiniAppFrame short label="Session summary">
                  <div className="sa-center">
                    <h2>Session done</h2>
                    <p>
                      Next review in 10 min. Cards you knew come back later, so
                      short daily sessions work best.
                    </p>
                    <div className="sa-sum">
                      <div>
                        <b>22</b>
                        <span>Knew</span>
                      </div>
                      <div>
                        <b>5</b>
                        <span>Again</span>
                      </div>
                      <div>
                        <b>15</b>
                        <span>New cards</span>
                      </div>
                    </div>
                  </div>
                  <div className="sa-cta">
                    <span className="sa-btn ma-fake-btn">Done</span>
                  </div>
                </MiniAppFrame>
                <figcaption className="mt-5">
                  <span className="block font-semibold">A clear end</span>
                  <span className="mt-1 block text-[15px] leading-6 text-muted">
                    Each session has due reviews plus up to {NEW_CARDS_PER_DAY}{" "}
                    new cards, then stops. Take another batch if you have time.
                  </span>
                </figcaption>
              </figure>
            </div>
            <p className="mt-10 text-sm text-muted">
              Screens from the app. Progress numbers are an example. Inside
              Telegram the app follows your light or dark theme.
            </p>
          </div>
        </section>

        {/* What's in the deck */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:items-start lg:py-20">
            <div>
              <h2 className="text-3xl leading-tight text-balance sm:text-4xl">
                Decks in @uniprep2go_bot
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted">
                The demo above uses real CFA Level 1 cards ({TOTAL} in the deck).
                Telegram loads the same study banks as Exam Pass for each loaded
                exam below.
              </p>
              <p className="mt-4 text-lg leading-8 text-muted">
                Preview {PREVIEW_TOTAL} CFA cards ({PREVIEW_CARDS_PER_TOPIC} per
                topic) free, or get{" "}
                <Link
                  className={cx(
                    "text-navy underline underline-offset-4",
                    btnFocus,
                  )}
                  href="/mock-exams/cfa-level-1-readiness-check"
                >
                  CFA Level 1 Exam Pass
                </Link>{" "}
                for every card plus mocks and the .apkg.
              </p>
              <ul className="mt-6 space-y-2 text-[15px] text-muted">
                {botDecks.map((d) => (
                  <li key={d.slug}>
                    {d.title} — {d.cardCount} cards
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-line bg-white">
              <div className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-4">
                <p className="font-semibold">Topics</p>
                <p className="text-sm text-muted">Cards</p>
              </div>
              <ul className="divide-y divide-line px-5 text-[15px]">
                {topicCounts.map(([name, count]) => (
                  <li className="flex justify-between gap-4 py-3" key={name}>
                    <span>{name}</span>
                    <span className="text-muted">{count}</span>
                  </li>
                ))}
              </ul>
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
                  <dd className="mt-2 max-w-[40em] leading-7 text-muted">
                    {faq.answer}
                  </dd>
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
                Your first card is one tap away.
              </h2>
              <p className="mt-4 max-w-[36em] text-lg leading-8 text-white/75">
                Open the bot, press Start, and tap Open flashcards. After checkout,
                use Study in Telegram on the order page or paste your
                UNIPREP-EXAM key in the bot.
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
