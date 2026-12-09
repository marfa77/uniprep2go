"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ExamPassCheckoutCta,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { InternalStripeCheckoutCta } from "@/components/checkout/internal-stripe-checkout-cta";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-url";
import {
  bankPassCheckoutButtonLabel,
  formatExamPassPriceLabel,
  oneTimeLifetimeAccessNote,
} from "@/lib/mock-exams/checkout-cta-labels";
import { EXAM_PASS_SCOPE_LINE } from "@/lib/mock-exams/exam-pass-buyer";
import { fetchClientProductAccess, notifyProductAccessRefresh } from "@/lib/mock-exams/client-access";
import { ActivationKeyCollapsible } from "./activation-key-collapsible";
import type { BankPassCheckoutLinks } from "@/lib/payments-client-checkout";
import type { PublicCarouselCard } from "@/lib/mock-exams/bank-carousel";
import { isFormulaTable, FormulaContent } from "@/lib/mock-exams/formula-content";
import { formulaBelongsOnFront } from "@/lib/mock-exams/formula-placement";
import { readBankWindow, writeBankWindow } from "./bank-window-cache";
import { trackClarityMockCheckoutClickFromSource } from "@/lib/clarity-mock";
import { trackMockEvent } from "./mock-analytics";
import { TypesetFormula } from "./typeset-formula";
import { safeLocalGet, safeLocalSet, safeParseJson } from "@/lib/safe-storage";

type Reveal = {
  correctOptionId: string;
  explanation: string;
  distractorExplanations: Record<string, string>;
  formula?: string | null;
};

type WindowResponse = {
  ok?: boolean;
  unlocked?: boolean;
  bankSize?: number;
  orderSize?: number;
  cards?: PublicCarouselCard[];
  message?: string;
};

type Handoff = { questionIds: string[]; repairTopicIds: string[] };

const handoffKey = (slug: string) => `uniprep2go:bank-handoff:${slug}`;
const indexKey = (slug: string) => `uniprep2go:bank-carousel:${slug}`;

export function readBankHandoff(slug: string): Handoff {
  const parsed = safeParseJson<Partial<Handoff>>(safeLocalGet(handoffKey(slug)));
  if (!parsed) return { questionIds: [], repairTopicIds: [] };
  return {
    questionIds: Array.isArray(parsed.questionIds) ? parsed.questionIds.filter((id) => typeof id === "string") : [],
    repairTopicIds: Array.isArray(parsed.repairTopicIds)
      ? parsed.repairTopicIds.filter((id) => typeof id === "string").slice(0, 3)
      : [],
  };
}

function readIndex(slug: string) {
  const value = Number(safeLocalGet(indexKey(slug)));
  return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

function CardFormula({ text }: { text: string }) {
  if (isFormulaTable(text)) return <FormulaContent className="mt-3" text={text} />;
  return <TypesetFormula text={text} />;
}

export function QuestionCardFace({
  card,
  index,
  orderSize,
  unlocked,
  revealed,
  onReveal,
  onNext,
  onBack,
}: {
  card: PublicCarouselCard;
  index: number;
  orderSize: number;
  unlocked: boolean;
  revealed: Reveal | null;
  onReveal: () => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const formulaText = revealed?.formula || card.formula;
  const placement = { prompt: card.prompt, formula: formulaText };
  return (
    <article className="mt-2 rounded-2xl border border-[#18140f]/10 bg-[#fffaf0] p-4 shadow-sm sm:mt-5 sm:rounded-3xl sm:p-8">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#1F3A5F]">{card.topicLabel}</p>
      <p className="mt-0.5 text-xs text-[#7a6e5a] sm:mt-1">
        {index + 1} of {orderSize}
        {card.topicCount > 1 ? ` · ${card.topicIndex} of ${card.topicCount} in this topic` : ""}
      </p>
      <h2 className="mt-2 text-[1.0625rem] font-semibold leading-[1.4] tracking-tight text-[#18140f] sm:mt-4 sm:text-2xl sm:leading-8 sm:text-balance">
        {card.prompt}
      </h2>
      {formulaText && formulaBelongsOnFront(placement) ? <CardFormula text={formulaText} /> : null}
      <ol className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-2">
        {card.options.map((option, optionIndex) => {
          const letter = String.fromCharCode(65 + optionIndex);
          const correct = revealed?.correctOptionId === option.id;
          const wrong = Boolean(revealed) && !correct;
          return (
            <li
              className={`rounded-xl border px-3 py-2.5 text-[0.9375rem] leading-[1.35] sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm sm:leading-6 ${
                correct
                  ? "border-[#1F3A5F] bg-[#1F3A5F]/10 text-[#18140f]"
                  : wrong
                    ? "border-transparent bg-[#18140f]/5 text-[#5f5749]"
                    : "border-[#18140f]/10 bg-white text-[#18140f]"
              }`}
              key={option.id}
            >
              <span className="mr-2 font-mono text-xs text-[#1F3A5F]">{letter}</span>
              {option.text}
              {correct ? (
                <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#1F3A5F]">
                  Correct
                </span>
              ) : null}
              {wrong && revealed?.distractorExplanations[option.id] ? (
                <span className="mt-1 block text-xs leading-5 text-[#7a6e5a]">
                  {revealed.distractorExplanations[option.id]}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
      {revealed ? (
        <div className="mt-3 rounded-2xl bg-[#f7f3ea] px-4 py-3 text-sm leading-6 sm:mt-5 text-[#18140f]">
          {formulaText && !formulaBelongsOnFront(placement) ? <CardFormula text={formulaText} /> : null}
          <p>{revealed.explanation}</p>
        </div>
      ) : (
        <p className="mt-5 hidden text-sm text-[#7a6e5a] sm:block">No score on this card. Show the answer when you want it.</p>
      )}
      <div
        className="fixed inset-x-0 z-20 border-t border-[#18140f]/10 bg-[#f7f3ea]/95 px-4 py-2 backdrop-blur sm:py-3"
        style={{ bottom: "var(--cookie-banner-offset, 0px)" }}
      >
        <div className="mx-auto flex max-w-2xl gap-2 sm:flex-wrap">
          <button className={`${navyBtn} flex-[1.4] whitespace-nowrap px-3 sm:flex-none sm:px-6`} disabled={Boolean(revealed)} onClick={onReveal} type="button">
            {revealed ? "Answer shown" : "Show answer"}
          </button>
          <button className={`${ghostBtn} flex-1 whitespace-nowrap px-3 sm:flex-none sm:px-6`} onClick={onNext} type="button">
            Next
          </button>
          <button className={`${ghostBtn} flex-1 whitespace-nowrap px-3 sm:flex-none sm:px-6`} disabled={index === 0} onClick={onBack} type="button">
            Back
          </button>
        </div>
      </div>
    </article>
  );
}

export function BankPassWall({
  deckForSale,
  deckSlug,
  examSlug,
  licenseKey,
  busy,
  error,
  onLicenseKey,
  onUnlock,
  onBack,
  bankPassCheckoutUrl,
  useStripeCheckout,
}: {
  deckForSale: boolean;
  deckSlug: string;
  examSlug: string;
  licenseKey: string;
  busy: boolean;
  error: string | null;
  onLicenseKey: (value: string) => void;
  onUnlock: () => void;
  onBack: () => void;
} & BankPassCheckoutLinks) {
  const checkoutHref = bankPassCheckoutUrl;
  const [accessUi, setAccessUi] = useState<ExamPassAccessUi>({});

  useEffect(() => {
    void fetchClientProductAccess(true, examSlug).then((access) => {
      setAccessUi({ examPassActive: access.examPassUnlocked });
    });
  }, [examSlug]);

  return (
    <section className="mt-5 rounded-3xl border border-[#1F3A5F]/20 bg-[#fffaf0] p-6 shadow-sm sm:p-8">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[#1F3A5F]">Exam Pass</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance text-[#18140f]">
        Unlock the rest of this question bank
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#4f493e]">
        {formatExamPassPriceLabel()} · lifetime · this exam only · no subscription · no account
      </p>
      <p className="mt-2 text-sm leading-6 text-[#5f5749]">{EXAM_PASS_SCOPE_LINE}</p>
      <ExamPassCheckoutCta
        access={accessUi}
        checkoutPath={checkoutHref}
        className={`${navyBtn} mt-6 w-full`}
        onActivate={() => {
          const source = `mock:${examSlug}:bank-pass:checkout`;
          trackMockEvent({
            name: "bank_pass_checkout_click",
            deckSlug,
            mockSlug: examSlug,
            source,
            destinationUrl: checkoutHref,
          });
          trackClarityMockCheckoutClickFromSource(source);
        }}
      />
      <p className="mt-3 text-xs leading-5 text-[#5f5749]">{oneTimeLifetimeAccessNote}</p>
      <div className="mt-4">
        <ActivationKeyCollapsible id="bank-pass-key-wrap">
          <div className="space-y-2">
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                autoComplete="off"
                className="min-h-11 w-full rounded-xl border border-[#18140f]/15 bg-white px-3 font-mono text-sm text-[#18140f] outline-none focus-visible:border-[#1F3A5F]"
                data-clarity-mask="true"
                id="bank-pass-key"
                onChange={(event) => onLicenseKey(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && licenseKey.trim() && !busy) onUnlock();
                }}
                placeholder="Activation key"
                spellCheck={false}
                value={licenseKey}
              />
              <button className={ghostBtn} disabled={busy || !licenseKey.trim()} onClick={onUnlock} type="button">
                {busy ? "Checking…" : "Unlock"}
              </button>
            </div>
            {error ? (
              <p className="text-sm text-[#7a2e2e]" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        </ActivationKeyCollapsible>
      </div>
      <button className={`${ghostBtn} mt-4 w-full`} onClick={onBack} type="button">
        Back
      </button>
    </section>
  );
}

const navyBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[#1F3A5F] px-5 text-sm font-semibold text-white transition hover:bg-[#17304f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A5F] disabled:opacity-50";
const ghostBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-[#18140f]/20 bg-[#fffaf0] px-5 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A5F] disabled:opacity-50";

export function BankCarousel({
  examSlug,
  examTitle,
  deckSlug,
  deckForSale = false,
  topics,
  bankPassCheckoutUrl,
  examPassCheckoutUrl: _examPassCheckoutUrl,
  skuFullyOwned: _skuFullyOwned,
  useStripeCheckout,
}: {
  examSlug: string;
  examTitle: string;
  deckSlug: string;
  deckForSale?: boolean;
  topics: Array<{ id: string; label: string }>;
} & BankPassCheckoutLinks) {
  const [cards, setCards] = useState<PublicCarouselCard[]>([]);
  const [unlocked, setUnlocked] = useState(false);
  const [bankSize, setBankSize] = useState(0);
  const [orderSize, setOrderSize] = useState(0);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState<Record<string, Reveal>>({});
  const [wall, setWall] = useState(false);
  const [focusTopicId, setFocusTopicId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [key, setKey] = useState("");
  const [keyError, setKeyError] = useState<string | null>(null);
  const [keyBusy, setKeyBusy] = useState(false);
  const [handoffTopics, setHandoffTopics] = useState<string[]>([]);
  const load = useCallback(
    async (offset: number, focus: string | null, replace: boolean) => {
      const handoff = readBankHandoff(examSlug);
      setHandoffTopics(handoff.repairTopicIds);
      const res = await fetch(`/api/mock-exams/${examSlug}/cards`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicIds: handoff.repairTopicIds,
          excludeIds: handoff.questionIds,
          seenIds: handoff.questionIds,
          offset,
          limit: 20,
          focusTopicId: focus,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as WindowResponse;
      if (!res.ok || !data.ok) {
        setLoading(false);
        setCards((current) => {
          if (current.length === 0) setError(data.message || "The question bank did not load.");
          return current;
        });
        return;
      }
      const nextCards = data.cards ?? [];
      setUnlocked(Boolean(data.unlocked));
      setBankSize(data.bankSize ?? 0);
      setOrderSize(data.orderSize ?? 0);
      setCards((current) => (replace ? nextCards : [...current, ...nextCards]));
      setLoading(false);
      setError(null);
      if (replace && offset === 0 && nextCards.length > 0) {
        writeBankWindow(examSlug, {
          unlocked: Boolean(data.unlocked),
          bankSize: data.bankSize ?? 0,
          orderSize: data.orderSize ?? 0,
          cards: nextCards,
        });
      }
    },
    [examSlug],
  );

  useEffect(() => {
    void fetch(`/api/mock-exams/bank-pass/status?examSlug=${encodeURIComponent(examSlug)}`, {
      cache: "no-store",
    })
      .then(async (res) => (await res.json().catch(() => ({}))) as { unlocked?: boolean })
      .then((data) => {
        if (data.unlocked) setUnlocked(true);
      })
      .catch(() => undefined);

    const cached = readBankWindow(examSlug);
    if (cached) {
      setCards(cached.cards);
      setUnlocked(cached.unlocked);
      setBankSize(cached.bankSize);
      setOrderSize(cached.orderSize);
      setLoading(false);
    }
    const start = readIndex(examSlug);
    setIndex(Math.min(start, Math.max(0, (cached?.cards.length ?? 1) - 1)));
    void load(0, null, true);
    trackMockEvent({
      name: "bank_carousel_view",
      deckSlug,
      mockSlug: examSlug,
      source: `mock:${examSlug}:bank-carousel`,
    });
  }, [deckSlug, examSlug, load]);

  useEffect(() => {
    safeLocalSet(indexKey(examSlug), String(index));
  }, [examSlug, index]);

  const card = cards[index] ?? null;
  const back = card ? revealed[card.id] : undefined;
  const progress = orderSize > 0 ? Math.min(100, Math.round(((index + (wall ? 1 : 0)) / orderSize) * 100)) : 0;
  const topicLine = useMemo(() => {
    return handoffTopics
      .map((id) => topics.find((topic) => topic.id === id)?.label)
      .filter((label): label is string => Boolean(label));
  }, [handoffTopics, topics]);

  async function reveal(id: string) {
    if (revealed[id]) return;
    const res = await fetch(`/api/mock-exams/${examSlug}/cards/reveal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.status === 402) {
      setWall(true);
      trackMockEvent({
        name: "bank_paywall_view",
        deckSlug,
        mockSlug: examSlug,
        source: `mock:${examSlug}:bank-paywall`,
      });
      return;
    }
    const data = (await res.json().catch(() => ({}))) as Reveal & { ok?: boolean };
    if (!res.ok || !data.ok) return;
    setRevealed((current) => ({ ...current, [id]: data }));
    trackMockEvent({
      name: "bank_card_reveal",
      deckSlug,
      mockSlug: examSlug,
      source: `mock:${examSlug}:bank-reveal`,
    });
  }

  function goNext() {
    if (wall || !card) return;
    const lastLoaded = index >= cards.length - 1;
    const lastInOrder = index >= orderSize - 1;
    if (!unlocked && (lastLoaded || lastInOrder)) {
      setWall(true);
      trackMockEvent({
        name: "bank_paywall_view",
        deckSlug,
        mockSlug: examSlug,
        source: `mock:${examSlug}:bank-paywall`,
      });
      return;
    }
    if (!lastLoaded) {
      setIndex((current) => current + 1);
      return;
    }
    if (!lastInOrder && unlocked) {
      void load(cards.length, focusTopicId, false).then(() => setIndex((current) => current + 1));
    }
  }

  function goBack() {
    if (wall) {
      setWall(false);
      return;
    }
    setIndex((current) => Math.max(0, current - 1));
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goBack();
      } else if (event.key === " " && card && !wall) {
        event.preventDefault();
        void reveal(card.id);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function redeem() {
    setKeyBusy(true);
    setKeyError(null);
    try {
      const res = await fetch("/api/mock-exams/bank-pass/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: key }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setKeyError(data.message || "Could not unlock with this key.");
        return;
      }
      trackMockEvent({
        name: "bank_pass_redeem_success",
        deckSlug,
        mockSlug: examSlug,
        source: `mock:${examSlug}:bank-pass:redeem`,
      });
      notifyProductAccessRefresh();
      setKey("");
      setWall(false);
      setUnlocked(true);
      setIndex(0);
      setLoading(true);
      await load(0, focusTopicId, true);
    } catch {
      setKeyError("Network error. Try again.");
    } finally {
      setKeyBusy(false);
    }
  }

  async function chooseTopic(topicId: string | null) {
    setFocusTopicId(topicId);
    setIndex(0);
    setWall(false);
    setLoading(true);
    await load(0, topicId, true);
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-3 py-2 pb-20 sm:px-6 sm:py-12 sm:pb-28">
      <div className="flex items-center justify-between gap-3 text-xs sm:hidden">
        <Link
          className="shrink-0 font-medium text-[#1F3A5F] underline decoration-[#1F3A5F]/30 underline-offset-4"
          href={`/mock-exams/${examSlug}`}
        >
          ← Practice test
        </Link>
        <p className="min-w-0 truncate text-right text-[#4f493e]">
          {examTitle}
          {bankSize > 0 ? (
            unlocked ? (
              ` · ${bankSize} questions`
            ) : (
              <>
                {" · "}
                {isInternalStripeCheckoutHref(bankPassCheckoutUrl) ? (
                  <InternalStripeCheckoutCta
                    checkoutPath={bankPassCheckoutUrl}
                    className="font-medium text-[#1F3A5F] underline decoration-[#1F3A5F]/30 underline-offset-4"
                    variant="inline-link"
                  >
                    {bankPassCheckoutButtonLabel}
                  </InternalStripeCheckoutCta>
                ) : (
                  <a
                    className="font-medium text-[#1F3A5F] underline decoration-[#1F3A5F]/30 underline-offset-4"
                    href={bankPassCheckoutUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {bankPassCheckoutButtonLabel}
                  </a>
                )}
              </>
            )
          ) : null}
        </p>
      </div>
      <Link
        className="hidden text-sm font-medium text-[#1F3A5F] underline decoration-[#1F3A5F]/30 underline-offset-4 sm:inline"
        href={`/mock-exams/${examSlug}`}
      >
        Back to the practice test
      </Link>
      <p className="mt-6 hidden font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[#1F3A5F] sm:block">Question bank</p>
      <h1 className="mt-2 hidden text-3xl font-semibold tracking-tight text-balance text-[#18140f] sm:block sm:text-4xl">{examTitle}</h1>
      {bankSize > 0 ? (
        unlocked ? (
          <p className="mt-3 hidden max-w-xl text-base leading-7 text-[#4f493e] sm:block">
            {bankSize} questions. The full bank is open on this browser.
          </p>
        ) : (
          <p className="mt-3 hidden max-w-xl text-base leading-7 text-[#4f493e] sm:block">
            {bankSize} questions across every topic in this exam.{" "}
            {isInternalStripeCheckoutHref(bankPassCheckoutUrl) ? (
              <InternalStripeCheckoutCta
                checkoutPath={bankPassCheckoutUrl}
                className="font-medium text-[#1F3A5F] underline decoration-[#1F3A5F]/30 underline-offset-4"
                variant="inline-link"
              >
                {bankPassCheckoutButtonLabel}
              </InternalStripeCheckoutCta>
            ) : (
              <a
                className="font-medium text-[#1F3A5F] underline decoration-[#1F3A5F]/30 underline-offset-4"
                href={bankPassCheckoutUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {bankPassCheckoutButtonLabel}
              </a>
            )}
            {deckForSale ? " Anki is included in Exam Pass when this exam ships a deck." : ""}
          </p>
        )
      ) : (
        <p className="mt-3 max-w-xl text-sm leading-7 text-[#4f493e] sm:text-base">Loading the bank.</p>
      )}
      {topicLine.length > 0 ? (
        <p className="mt-1 truncate text-xs font-medium text-[#18140f] sm:mt-2 sm:whitespace-normal sm:text-sm">From your misses: {topicLine.join(", ")}</p>
      ) : null}

      {unlocked ? (
        <div className="mt-2 flex gap-2 overflow-x-auto sm:mt-5 sm:flex-wrap sm:overflow-visible">
          <button className={chipClass(focusTopicId === null)} onClick={() => void chooseTopic(null)} type="button">
            All topics
          </button>
          {topics.map((topic) => (
            <button
              className={chipClass(focusTopicId === topic.id)}
              key={topic.id}
              onClick={() => void chooseTopic(topic.id)}
              type="button"
            >
              {topic.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-2 h-1 overflow-hidden rounded-full sm:mt-4 bg-[#18140f]/10">
        <div className="h-full rounded-full bg-[#1F3A5F] transition-[width]" style={{ width: `${progress}%` }} />
      </div>

      {loading ? (
        <div className="mt-5 h-80 animate-pulse rounded-3xl bg-[#fffaf0]" />
      ) : error ? (
        <p className="mt-6 text-sm text-[#7a2e2e]" role="alert">
          {error}
        </p>
      ) : wall ? (
        <BankPassWall
          bankPassCheckoutUrl={bankPassCheckoutUrl}
          examPassCheckoutUrl={_examPassCheckoutUrl}
          skuFullyOwned={_skuFullyOwned}
          busy={keyBusy}
          deckForSale={deckForSale}
          deckSlug={deckSlug}
          error={keyError}
          examSlug={examSlug}
          licenseKey={key}
          onBack={goBack}
          onLicenseKey={setKey}
          onUnlock={() => void redeem()}
          useStripeCheckout={useStripeCheckout}
        />
      ) : card ? (
        <QuestionCardFace
          card={card}
          index={index}
          onBack={goBack}
          onNext={goNext}
          onReveal={() => void reveal(card.id)}
          orderSize={orderSize}
          revealed={back ?? null}
          unlocked={unlocked}
        />
      ) : (
        <p className="mt-6 text-sm text-[#5f5749]">No cards in this topic.</p>
      )}
    </div>
  );
}

function chipClass(active: boolean) {
  return active
    ? "shrink-0 rounded-full bg-[#1F3A5F] px-3 py-1.5 text-xs font-semibold text-white"
    : "shrink-0 rounded-full border border-[#18140f]/15 bg-[#fffaf0] px-3 py-1.5 text-xs font-medium text-[#18140f]";
}

export function writeBankHandoff(
  slug: string,
  handoff: { questionIds: string[]; repairTopicIds: string[] },
) {
  safeLocalSet(
    handoffKey(slug),
    JSON.stringify({
      at: new Date().toISOString(),
      questionIds: handoff.questionIds,
      repairTopicIds: handoff.repairTopicIds.slice(0, 3),
    }),
  );
}
