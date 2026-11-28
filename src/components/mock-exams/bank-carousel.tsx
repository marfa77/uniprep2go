"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BANK_PASS_CHECKOUT_URL, BANK_PASS_PRICE_USD } from "@/lib/mock-exams/bank-pass";
import type { PublicCarouselCard } from "@/lib/mock-exams/bank-carousel";
import { isFormulaTable, FormulaContent } from "@/lib/mock-exams/formula-content";
import { formulaBelongsOnFront } from "@/lib/mock-exams/formula-placement";
import { trackMockEvent } from "./mock-analytics";
import { TypesetFormula } from "./typeset-formula";

type Reveal = {
  correctOptionId: string;
  explanation: string;
  distractorExplanations: Record<string, string>;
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
  try {
    const raw = localStorage.getItem(handoffKey(slug));
    if (!raw) return { questionIds: [], repairTopicIds: [] };
    const parsed = JSON.parse(raw) as Partial<Handoff>;
    return {
      questionIds: Array.isArray(parsed.questionIds) ? parsed.questionIds.filter((id) => typeof id === "string") : [],
      repairTopicIds: Array.isArray(parsed.repairTopicIds)
        ? parsed.repairTopicIds.filter((id) => typeof id === "string").slice(0, 3)
        : [],
    };
  } catch {
    return { questionIds: [], repairTopicIds: [] };
  }
}

function readIndex(slug: string) {
  const value = Number(localStorage.getItem(indexKey(slug)));
  return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

function CardFormula({ text }: { text: string }) {
  if (isFormulaTable(text)) return <FormulaContent className="mt-3" text={text} />;
  return <TypesetFormula text={text} />;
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
}: {
  examSlug: string;
  examTitle: string;
  deckSlug: string;
  deckForSale?: boolean;
  topics: Array<{ id: string; label: string }>;
}) {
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
        setError(data.message || "The question bank did not load.");
        setLoading(false);
        return;
      }
      setUnlocked(Boolean(data.unlocked));
      setBankSize(data.bankSize ?? 0);
      setOrderSize(data.orderSize ?? 0);
      setCards((current) => (replace ? data.cards ?? [] : [...current, ...(data.cards ?? [])]));
      setLoading(false);
      setError(null);
    },
    [examSlug],
  );

  useEffect(() => {
    const start = readIndex(examSlug);
    setIndex(start);
    void load(0, null, true);
    trackMockEvent({
      name: "bank_carousel_view",
      deckSlug,
      mockSlug: examSlug,
      source: `mock:${examSlug}:bank-carousel`,
    });
  }, [deckSlug, examSlug, load]);

  useEffect(() => {
    localStorage.setItem(indexKey(examSlug), String(index));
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
    if (!unlocked && lastLoaded) {
      if (!revealed[card.id]) {
        void reveal(card.id);
        return;
      }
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
    <div className="mx-auto w-full max-w-2xl px-4 py-8 pb-28 sm:px-6 sm:py-12 sm:pb-28">
      <Link
        className="text-sm font-medium text-[#1F3A5F] underline decoration-[#1F3A5F]/30 underline-offset-4"
        href={`/mock-exams/${examSlug}`}
      >
        Back to the practice test
      </Link>
      <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[#1F3A5F]">Question bank</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-[#18140f] sm:text-4xl">{examTitle}</h1>
      <p className="mt-3 max-w-xl text-base leading-7 text-[#4f493e]">
        {bankSize > 0
          ? unlocked
            ? `${bankSize} questions. The full bank is open on this browser.`
            : deckForSale
              ? `${bankSize} questions. The first nine are free. Bank Pass is $${BANK_PASS_PRICE_USD} for the rest of every live exam. The Anki file is a separate purchase.`
              : `${bankSize} questions. The first nine are free. Bank Pass is $${BANK_PASS_PRICE_USD} for the rest of every live exam.`
          : "Loading the bank."}
      </p>
      {topicLine.length > 0 ? (
        <p className="mt-2 text-sm font-medium text-[#18140f]">From your misses: {topicLine.join(", ")}</p>
      ) : null}

      {unlocked ? (
        <div className="mt-5 flex flex-wrap gap-2">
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

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-[#18140f]/10">
        <div className="h-full rounded-full bg-[#1F3A5F] transition-[width]" style={{ width: `${progress}%` }} />
      </div>

      {loading ? (
        <div className="mt-5 h-80 animate-pulse rounded-3xl bg-[#fffaf0]" />
      ) : error ? (
        <p className="mt-6 text-sm text-[#7a2e2e]" role="alert">
          {error}
        </p>
      ) : wall ? (
        <section className="mt-5 rounded-3xl border border-[#1F3A5F]/20 bg-[#fffaf0] p-6 shadow-sm sm:p-8">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[#1F3A5F]">Bank Pass</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance text-[#18140f]">
            The rest of this bank is on Bank Pass
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#4f493e]">
            One-time ${BANK_PASS_PRICE_USD} · every exam · no subscription · no account
          </p>
          {deckForSale ? (
            <p className="mt-2 text-sm leading-6 text-[#5f5749]">The Anki file stays a separate purchase.</p>
          ) : null}
          <a
            className={`${navyBtn} mt-6 w-full`}
            href={BANK_PASS_CHECKOUT_URL}
            onClick={() =>
              trackMockEvent({
                name: "bank_pass_checkout_click",
                deckSlug,
                mockSlug: examSlug,
                source: `mock:${examSlug}:bank-pass:checkout`,
                destinationUrl: BANK_PASS_CHECKOUT_URL,
              })
            }
            rel="noopener noreferrer"
            target="_blank"
          >
            Get Bank Pass — ${BANK_PASS_PRICE_USD}
          </a>
          <p className="mt-3 text-xs leading-5 text-[#5f5749]">
            Your license key appears on the Gumroad receipt and in the email. Paste it here — this page stays open.
          </p>
          <label className="mt-4 block text-sm font-medium text-[#18140f]" htmlFor="bank-pass-key">
            Have a key? Paste your Gumroad license key
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              autoComplete="off"
              className="min-h-12 w-full rounded-xl border border-[#18140f]/15 bg-white px-4 font-mono text-sm text-[#18140f] outline-none focus-visible:border-[#1F3A5F]"
              id="bank-pass-key"
              onChange={(event) => setKey(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && key.trim() && !keyBusy) void redeem();
              }}
              placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX"
              spellCheck={false}
              value={key}
            />
            <button className={ghostBtn} disabled={keyBusy || !key.trim()} onClick={() => void redeem()} type="button">
              {keyBusy ? "Checking…" : "Unlock"}
            </button>
          </div>
          {keyError ? (
            <p className="mt-2 text-sm text-[#7a2e2e]" role="alert">
              {keyError}
            </p>
          ) : null}
          <button className={`${ghostBtn} mt-4 w-full`} onClick={goBack} type="button">
            Back
          </button>
        </section>
      ) : card ? (
        <article className="mt-5 rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-6 shadow-sm sm:p-8">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#1F3A5F]">{card.topicLabel}</p>
          <p className="mt-1 text-xs text-[#7a6e5a]">
            {index + 1} of {orderSize}
            {unlocked ? "" : " · free"}
            {card.topicCount > 1 ? ` · ${card.topicIndex} of ${card.topicCount} in this topic` : ""}
          </p>
          <h2 className="mt-4 text-xl font-semibold leading-8 tracking-tight text-balance text-[#18140f] sm:text-2xl">
            {card.prompt}
          </h2>
          {card.formula && formulaBelongsOnFront(card) ? <CardFormula text={card.formula} /> : null}
          <ol className="mt-5 space-y-2">
            {card.options.map((option, optionIndex) => {
              const letter = String.fromCharCode(65 + optionIndex);
              const correct = back?.correctOptionId === option.id;
              const wrong = Boolean(back) && !correct;
              return (
                <li
                  className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${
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
                  {wrong && back?.distractorExplanations[option.id] ? (
                    <span className="mt-1 block text-xs leading-5 text-[#7a6e5a]">
                      {back.distractorExplanations[option.id]}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
          {back ? (
            <div className="mt-5 rounded-2xl bg-[#f7f3ea] px-4 py-3 text-sm leading-6 text-[#18140f]">
              {card.formula && !formulaBelongsOnFront(card) ? <CardFormula text={card.formula} /> : null}
              <p>{back.explanation}</p>
            </div>
          ) : (
            <p className="mt-5 text-sm text-[#7a6e5a]">No score on this card. Show the answer when you want it.</p>
          )}
          <div
            className="fixed inset-x-0 z-20 border-t border-[#18140f]/10 bg-[#f7f3ea]/95 px-4 py-3 backdrop-blur"
            style={{ bottom: "var(--cookie-banner-offset, 0px)" }}
          >
            <div className="mx-auto flex max-w-2xl flex-wrap gap-2">
              <button className={navyBtn} disabled={Boolean(back)} onClick={() => void reveal(card.id)} type="button">
                {back ? "Answer shown" : "Show answer"}
              </button>
              <button className={ghostBtn} onClick={goNext} type="button">
                Next
              </button>
              <button className={ghostBtn} disabled={index === 0 && !wall} onClick={goBack} type="button">
                Back
              </button>
            </div>
          </div>
        </article>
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
  localStorage.setItem(
    handoffKey(slug),
    JSON.stringify({
      at: new Date().toISOString(),
      questionIds: handoff.questionIds,
      repairTopicIds: handoff.repairTopicIds.slice(0, 3),
    }),
  );
}
