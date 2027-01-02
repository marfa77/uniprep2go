"use client";

import Link from "next/link";
import { ExamPassCheckoutCta } from "@/components/checkout/exam-pass-access-cta";
import { examPassPdfSlug } from "@/lib/exam-pass-materials";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { freeSessionFacts } from "@/lib/mock-exams/free-diagnostic";
import type { MockSessionMode } from "@/lib/mock-exams/session-mode";
import type { MockExamConfig } from "@/lib/mock-exams/types";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import { isDeckLoadedInStudyBot } from "@/lib/study/study-bot-manifest";
import { trackMockEvent } from "./mock-analytics";
import { MockPassKeyForm } from "./mock-pass-key-form";
import { MockLandingStartCta } from "./mock-landing-start-cta";

export type PracticeIntro = { title: string; headline: string; hasDeck: boolean; scopeNote?: string };

type PracticeStartProps = {
  practice: PracticeIntro;
  config: MockExamConfig;
  cardCount?: number;
  mode: MockSessionMode;
  setMode: (mode: MockSessionMode) => void;
  onStart: () => void;
  onRedeemed: (remaining: number) => void;
  /** Bank missing — only hard block. Access checks queue the click upstream. */
  disabled: boolean;
  starting: boolean;
  resume: boolean;
  fullAccess: boolean;
  accessNote: string | null;
  error: string | null;
  checkoutUrl: string;
  alternate?: { href: string; label: string };
};

export function PracticeStart({
  practice: { title, headline, hasDeck, scopeNote },
  config,
  cardCount,
  mode,
  setMode,
  onStart,
  onRedeemed,
  disabled,
  starting,
  resume,
  fullAccess,
  accessNote,
  error,
  checkoutUrl,
  alternate,
}: PracticeStartProps) {
  const { freeQuestionCount, freeDurationMinutes } = freeSessionFacts(config);
  const count = fullAccess ? config.questionCount : freeQuestionCount;
  const minutes = fullAccess ? config.durationMinutes : freeDurationMinutes;
  const deckSlug = config.linkedDeckSlug;
  const materials = [
    hasDeck && (cardCount ? `${cardCount.toLocaleString("en-US")} Anki cards` : "Anki deck"),
    hasDeck && examPassPdfSlug(deckSlug) && (deckSlug.startsWith("cfa-") ? "formula PDF" : "study guide PDF"),
    isDeckLoadedInStudyBot(deckSlug) && "Telegram practice",
  ].filter((part): part is string => Boolean(part));

  const startLabel = fullAccess
    ? "Start full mock"
    : resume
      ? "Resume free test"
      : "Start free test";
  const startHint = fullAccess
    ? undefined
    : `${count} questions · no sign-up`;

  return (
    <section
      id="start-mock"
      aria-labelledby="practice-title"
      className="flex min-h-[calc(100svh-57px)] flex-col pt-4 pb-8 sm:pt-7"
    >
      <h1
        id="practice-title"
        className="text-[26px] leading-[1.15] font-bold! tracking-tight! sm:text-4xl"
      >
        {headline}
      </h1>
      <p className="mt-2 text-[15px] leading-[1.4] text-muted sm:text-base">
        {fullAccess
          ? accessNote
          : `Free ${count}-question diagnostic — topic scores and mistakes to fix.`}
      </p>
      {scopeNote ? <p className="mt-1.5 text-sm leading-[1.45] text-ink">{scopeNote}</p> : null}

      <MockLandingStartCta
        className="mt-4 sm:mt-5"
        disabled={disabled}
        hint={startHint}
        label={startLabel}
        onClick={onStart}
        starting={starting}
      />

      <fieldset
        className="mt-5 grid grid-cols-2 rounded border border-line bg-white p-1 sm:mt-6"
        aria-describedby="mode-caption"
      >
        <legend className="sr-only">Practice mode</legend>
        {(["exam", "learn"] as const).map((value) => (
          <label className="cursor-pointer" key={value}>
            <input
              type="radio"
              name="practice-mode"
              className="peer sr-only"
              value={value}
              checked={mode === value}
              onChange={() => setMode(value)}
            />
            <span className="block rounded py-2 text-center text-sm font-medium text-muted transition-colors peer-checked:bg-navy peer-checked:font-semibold peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
              {value === "exam" ? "Exam" : "Learn"}
            </span>
          </label>
        ))}
      </fieldset>
      <p className="mt-2 font-mono text-[12px] leading-snug tabular-nums text-muted sm:text-[13px]">
        {count} questions · {mode === "learn" ? "Untimed" : `${minutes} min`}
        {!fullAccess ? " · No signup" : ""}
      </p>
      <p className="mt-1 text-[13px] text-muted" id="mode-caption">
        {mode === "exam" ? "Exam mode: review after you finish." : "Learn mode: check each answer as you go."}
      </p>

      {error ? (
        <p className="mt-2 text-sm text-[#7a2e2e]" role="alert">
          {error}
        </p>
      ) : null}
      {!fullAccess ? (
        <p className="mt-3 text-[13px] leading-snug text-muted">
          Free run: topic scores and a short answer preview. Retake the same {count} questions anytime.
        </p>
      ) : null}

      <hr className="my-6 border-line sm:my-7" />
      {!fullAccess ? (
        <details className="group">
          <summary className="cursor-pointer list-none font-sans! text-[15px] font-semibold! tracking-normal! [&::-webkit-details-marker]:hidden">
            <div className="flex items-baseline justify-between gap-4">
              <span>{title} Exam Pass</span>
              <span className="font-mono text-sm font-medium whitespace-nowrap">${EXAM_PASS_PRICE_USD} once</span>
            </div>
            <span className="mt-1 block text-sm font-normal text-navy group-open:hidden">
              See unlimited mock details →
            </span>
          </summary>
          <ul className="mt-3 space-y-1.5 text-sm leading-[1.45] text-muted">
            <li>
              Unlimited {config.questionCount}-question mocks · {config.durationMinutes} min each
            </li>
            <li>Full explanations and question bank</li>
            <li>
              <a className="underline underline-offset-4" href="#certificate">
                Certificate for LinkedIn
              </a>{" "}
              when you pass
            </li>
            {materials.length > 0 ? <li>{new Intl.ListFormat("en").format(materials)}</li> : null}
          </ul>
          <details className="mt-3.5 text-sm text-navy">
            <summary className="cursor-pointer list-none font-medium hover:underline [&::-webkit-details-marker]:hidden">
              See what’s included →
            </summary>
            <div className="mt-3 space-y-3">
              <p className="text-muted">{config.topics.map((topic) => topic.label).join(" · ")}</p>
              <Link className="block underline underline-offset-4" href={`/mock-exams/${config.slug}/cards`}>
                Preview question bank
              </Link>
              {hasDeck ? (
                <Link className="block underline underline-offset-4" href={`/decks/${deckSlug}`}>
                  View study materials
                </Link>
              ) : null}
              <ExamPassCheckoutCta
                access={{ examPassActive: false }}
                checkoutPath={checkoutUrl}
                className="min-h-[52px] w-full rounded-[6px] bg-navy px-3 text-base font-semibold text-white hover:opacity-95"
                onActivate={() =>
                  trackMockEvent({
                    name: "mock_pass_checkout_click",
                    deckSlug,
                    mockSlug: config.slug,
                    source: `mock:${config.slug}:landing:exam_pass`,
                    destinationUrl: checkoutUrl,
                  })
                }
              />
              <p className="text-center text-muted">One payment · {EXAM_PASS_REFUND_SHORT}</p>
              <MockPassKeyForm
                deckSlug={deckSlug}
                mockSlug={config.slug}
                onRedeemed={onRedeemed}
                placement="start"
                useStripeCheckout
              />
              {alternate ? (
                <Link href={alternate.href} className="block underline">
                  {alternate.label}
                </Link>
              ) : null}
            </div>
          </details>
        </details>
      ) : (
        <details className="mt-3.5 text-sm text-navy" open={fullAccess || undefined}>
          <summary className="cursor-pointer list-none font-medium hover:underline [&::-webkit-details-marker]:hidden">
            Your study materials
          </summary>
          <div className="mt-3 space-y-3">
            <p className="text-muted">{config.topics.map((topic) => topic.label).join(" · ")}</p>
            <Link className="block underline underline-offset-4" href={`/mock-exams/${config.slug}/cards`}>
              Open question bank
            </Link>
            {hasDeck ? (
              <Link className="block underline underline-offset-4" href={`/decks/${deckSlug}`}>
                View study materials
              </Link>
            ) : null}
          </div>
        </details>
      )}
      <p className="mt-auto pt-6 text-xs leading-[1.45] text-muted sm:pt-8">
        {config.examBody === "CFA Institute"
          ? "Independent prep. Not affiliated with or endorsed by CFA Institute."
          : config.disclaimer}
      </p>
      <div className="h-[calc(4.5rem+env(safe-area-inset-bottom))] shrink-0 sm:hidden" aria-hidden />
    </section>
  );
}