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

export type PracticeIntro = { title: string; headline: string; hasDeck: boolean; scopeNote?: string };

type PracticeStartProps = {
  practice: PracticeIntro;
  config: MockExamConfig;
  cardCount?: number;
  mode: MockSessionMode;
  setMode: (mode: MockSessionMode) => void;
  onStart: () => void;
  onRedeemed: (remaining: number) => void;
  /** Page scripts are not ready yet, so a click would be lost. */
  disabled: boolean;
  /** The reader has pressed Start and the session is on its way. */
  starting: boolean;
  resume: boolean;
  fullAccess: boolean;
  accessNote: string | null;
  error: string | null;
  checkoutUrl: string;
  alternate?: { href: string; label: string };
  /** Dubai RERA only: guest Exam Pass CTA visible above “See what’s included”. */
  guestExamPassAboveFold?: boolean;
};

export function PracticeStart({
  practice: { title, headline, hasDeck, scopeNote }, config, cardCount, mode, setMode,
  onStart, onRedeemed, disabled, starting, resume, fullAccess, accessNote, error, checkoutUrl, alternate,
  guestExamPassAboveFold = false,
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
  const action = fullAccess ? "Start full mock" : resume ? "Resume free practice" : "Start free practice";

  return (
    <section id="start-mock" aria-labelledby="practice-title"
      className="flex min-h-[calc(100svh-57px)] flex-col pt-7 pb-8">
      <h1 id="practice-title" className="text-[28px] leading-[1.18] font-bold! tracking-tight! sm:text-4xl">
        {headline}
      </h1>
      <p className="mt-2.5 text-base leading-[1.45] text-muted">
        {fullAccess ? accessNote : `Try ${count} questions free. See mistakes you can work on.`}
      </p>
      {scopeNote && <p className="mt-2 text-sm leading-[1.45] text-ink">{scopeNote}</p>}
      <p className="mt-3 font-mono text-[13px] leading-snug tabular-nums">
        {count} questions · {mode === "learn" ? "Untimed" : `${minutes} min`}{!fullAccess && " · No signup"}
      </p>

      <fieldset className="mt-6 grid grid-cols-2 rounded border border-line bg-white p-1" aria-describedby="mode-caption">
        <legend className="sr-only">Practice mode</legend>
        {(["exam", "learn"] as const).map((value) => (
          <label className="cursor-pointer" key={value}>
            <input type="radio" name="practice-mode" className="peer sr-only" value={value}
              checked={mode === value} onChange={() => setMode(value)} />
            <span className="block rounded py-2 text-center text-sm font-medium text-muted transition-colors peer-checked:bg-navy peer-checked:font-semibold peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
              {value === "exam" ? "Exam" : "Learn"}
            </span>
          </label>
        ))}
      </fieldset>
      <p className="mt-2 text-[13px] text-muted" id="mode-caption">
        {mode === "exam" ? "Exam mode: review after you finish." : "Learn mode: check each answer as you go."}
      </p>
      <button type="button" onClick={onStart} disabled={disabled || starting} aria-busy={starting}
        className="mt-5 min-h-[52px] w-full rounded-[6px] bg-navy px-3 font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-60">
        {starting ? "Starting…" : action}
      </button>
      {error && <p className="mt-2 text-sm text-[#7a2e2e]" role="alert">{error}</p>}
      {!fullAccess && (
        <p className="mt-2.5 text-center text-[13px] text-muted">Free: topic scores and a short answer preview. Retake the same {count} questions anytime.</p>
      )}

      {!fullAccess && guestExamPassAboveFold ? (
        <div className="mt-5 space-y-3">
          <ExamPassCheckoutCta
            access={{ examPassActive: false }}
            checkoutPath={checkoutUrl}
            className="min-h-[52px] w-full rounded-[6px] bg-navy px-3 text-base font-semibold text-white hover:opacity-95"
            onActivate={() => trackMockEvent({
              name: "mock_pass_checkout_click", deckSlug, mockSlug: config.slug,
              source: `mock:${config.slug}:landing:exam_pass`, destinationUrl: checkoutUrl,
            })}
          />
          <p className="text-center text-[13px] text-muted">
            Exam Pass — ${EXAM_PASS_PRICE_USD} · lifetime · {EXAM_PASS_REFUND_SHORT}
          </p>
        </div>
      ) : null}

      <hr className="my-7 border-line" />
      {!fullAccess && (
        <>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-sans! text-[15px] font-semibold! tracking-normal!">{title} Exam Pass</h2>
            <span className="font-mono text-sm font-medium whitespace-nowrap">${EXAM_PASS_PRICE_USD} once</span>
          </div>
          <ul className="mt-3 space-y-1.5 text-sm leading-[1.45] text-muted">
            <li>Unlimited {config.questionCount}-question mocks · {config.durationMinutes} min each</li>
            <li>Full explanations and question bank</li>
            <li><a className="underline underline-offset-4" href="#certificate">Certificate for LinkedIn</a> when you pass</li>
            {materials.length > 0 && <li>{new Intl.ListFormat("en").format(materials)}</li>}
          </ul>
        </>
      )}
      <details className="mt-3.5 text-sm text-navy" open={fullAccess || undefined}>
        <summary className="cursor-pointer list-none font-medium hover:underline [&::-webkit-details-marker]:hidden">
          {fullAccess ? "Your study materials" : "See what’s included →"}
        </summary>
        <div className="mt-3 space-y-3">
          <p className="text-muted">{config.topics.map(topic => topic.label).join(" · ")}</p>
          <Link className="block underline underline-offset-4" href={`/mock-exams/${config.slug}/cards`}>
            {fullAccess ? "Open question bank" : "Preview question bank"}
          </Link>
          {hasDeck && <Link className="block underline underline-offset-4" href={`/decks/${deckSlug}`}>View study materials</Link>}
          {!fullAccess && !guestExamPassAboveFold ? (
            <>
              <ExamPassCheckoutCta
                access={{ examPassActive: false }}
                checkoutPath={checkoutUrl}
                className="min-h-[52px] w-full rounded-[6px] bg-navy px-3 text-base font-semibold text-white hover:opacity-95"
                onActivate={() => trackMockEvent({
                  name: "mock_pass_checkout_click", deckSlug, mockSlug: config.slug,
                  source: `mock:${config.slug}:landing:exam_pass`, destinationUrl: checkoutUrl,
                })}
              />
              <p className="text-center text-[13px] text-muted">
                Exam Pass — ${EXAM_PASS_PRICE_USD} · lifetime · {EXAM_PASS_REFUND_SHORT}
              </p>
              <MockPassKeyForm deckSlug={deckSlug} mockSlug={config.slug} onRedeemed={onRedeemed}
                placement="start" useStripeCheckout />
            </>
          ) : !fullAccess ? (
            <MockPassKeyForm deckSlug={deckSlug} mockSlug={config.slug} onRedeemed={onRedeemed}
              placement="start" useStripeCheckout />
          ) : null}
          {alternate && <Link href={alternate.href} className="block underline">{alternate.label}</Link>}
        </div>
      </details>
      <p className="mt-auto pt-8 text-xs leading-[1.45] text-muted">
        {config.examBody === "CFA Institute"
          ? "Independent prep. Not affiliated with or endorsed by CFA Institute."
          : config.disclaimer}
      </p>
    </section>
  );
}
