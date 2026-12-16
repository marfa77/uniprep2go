"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ExamPassWhatsInside } from "@/components/exam-pass/exam-pass-whats-inside";
import {
  EXAM_PASS_OFFER,
} from "@/lib/mock-exams/exam-pass-buyer";
import { oneTimeLifetimeAccessNote } from "@/lib/mock-exams/checkout-cta-labels";
import type { MockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import type { FreeAttemptRecord } from "@/lib/mock-exams/free-attempt";
import { FREE_DIAGNOSTIC_QUESTIONS } from "@/lib/mock-exams/free-diagnostic";
import { mockSessionModeLabel } from "@/lib/mock-exams/session-mode";
import { trackMockEvent } from "./mock-analytics";
import {
  ExamPassCheckoutCta,
  examPassAccessLabel,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { fetchClientProductAccess } from "@/lib/mock-exams/client-access";
import { MockPassKeyForm } from "./mock-pass-key-form";
import { FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON } from "@/lib/fr-examen-civique-purchase-path";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import { isActivePostmockOffer } from "@/lib/postmock-offer/results-exam-pass-cta";
import { PostmockResultsExamPassCheckoutButton } from "./postmock-results-exam-pass-cta";

export { MockPassKeyForm } from "./mock-pass-key-form";

type MockPassPaywallProps = {
  mockSlug: string;
  deckSlug: string;
  placement: "landing" | "retake";
  activePostmockOffer?: ActivePostmockOffer | null;
  attemptSeed?: string;
  freeAttempt: FreeAttemptRecord | null;
  passExhausted: boolean;
  onRedeemed: (remaining: number) => void;
  onClose?: () => void;
  questionCount?: number;
  freeQuestionCount?: number;
  bankCarouselHref?: string | null;
  bankTopicLine?: string | null;
  deckOffer?: { href: string; label: string } | null;
  deckCardCount?: number;
  includesAnkiDeck?: boolean;
} & MockExamCheckoutLinks;

function formatFreeAttempt(record: FreeAttemptRecord | null) {
  if (!record) return null;
  const date = record.at ? new Date(record.at) : null;
  const when =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString(undefined, { month: "short", day: "numeric" })
      : null;
  return `${mockSessionModeLabel(record.mode)} mode${when ? ` · ${when}` : ""}`;
}

export function MockPassPaywall({
  mockSlug,
  deckSlug,
  placement,
  freeAttempt,
  passExhausted,
  onRedeemed,
  onClose,
  questionCount,
  freeQuestionCount = FREE_DIAGNOSTIC_QUESTIONS,
  bankCarouselHref = null,
  bankTopicLine = null,
  deckOffer = null,
  deckCardCount,
  includesAnkiDeck = true,
  mockPassCheckoutUrl,
  useStripeCheckout,
  activePostmockOffer = null,
  attemptSeed,
}: MockPassPaywallProps) {
  const postmockOfferLive = isActivePostmockOffer(activePostmockOffer);
  const titleId = useId();
  const pathname = usePathname();
  const loginNext = pathname ? `/login?next=${encodeURIComponent(pathname)}` : "/login";
  const [accessUi, setAccessUi] = useState<ExamPassAccessUi>({});

  useEffect(() => {
    void fetchClientProductAccess(Boolean(mockPassCheckoutUrl), mockSlug).then((access) => {
      setAccessUi({ examPassActive: access.examPassUnlocked });
    });
  }, [mockPassCheckoutUrl, mockSlug]);

  const activeLabel = examPassAccessLabel(accessUi);

  useEffect(() => {
    trackMockEvent({
      name: "mock_paywall_view",
      deckSlug,
      mockSlug,
      source: `mock:${mockSlug}:paywall:${placement}:${passExhausted ? "exhausted" : "free_used"}`,
    });
  }, [deckSlug, mockSlug, passExhausted, placement]);

  const freeAttemptLabel = formatFreeAttempt(freeAttempt);
  const french = mockRunnerUiLocale(mockSlug) === "fr";
  const qCount = questionCount ?? 60;

  return (
    <section
      aria-labelledby={titleId}
      className="space-y-5 rounded-2xl border border-[#1f3a5f]/20 bg-[#f7f3ea] p-4 sm:p-6"
      id="mock-pass"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">
            {french ? "Étape suivante" : "Next step"}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#18140f]" id={titleId}>
            {french
              ? passExhausted
                ? "Toutes les tentatives de votre pass sont utilisées"
                : `Débloquez le simulateur complet ${qCount} questions`
              : passExhausted
                ? `All attempts on your pass are used`
                : `Unlock the full ${qCount}-question mock`}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#4f493e]">
            {french
              ? passExhausted
                ? `Collez à nouveau votre clé d’activation pour passer en accès illimité, ou prenez l’Exam Pass ${EXAM_PASS_PRICE_USD} $ à vie pour cet examen.`
                : activeLabel
                  ? `${activeLabel} — lancez le simulateur ${qCount} questions ou le mode cartes.`
                  : `${FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON} : simulateur ${qCount} questions, tentatives illimitées, cartes sur le site et deck Anki inclus${
                      freeAttemptLabel ? ` (départ gratuit : ${freeAttemptLabel})` : ""
                    }.`
              : passExhausted
                ? `Paste your activation key again to switch it to unlimited access, or get ${EXAM_PASS_OFFER} for this exam.`
                : activeLabel
                  ? `${activeLabel} — start the full ${qCount}-question mock or flip the question bank.`
                  : `Get ${EXAM_PASS_OFFER} for the full ${qCount}-question mock, readiness score, complete error explanations, unlimited retakes, on-site flips, and the linked deck when included${
                      freeAttemptLabel ? ` (free sample: ${freeAttemptLabel})` : ""
                    }. The first ${freeQuestionCount} questions stay free with unlimited retakes.`}
          </p>
        </div>
        {onClose ? (
          <button
            aria-label="Close paywall"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#18140f]/15 text-lg leading-none text-[#4f493e] transition hover:border-[#18140f] hover:text-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        ) : null}
      </div>

      <div className="space-y-3">
        {activeLabel ? (
          <p className="rounded-2xl border border-[#1f3a5f]/20 bg-[#fffaf0] px-4 py-3 text-sm font-medium text-[#1f3a5f]">
            {activeLabel}
          </p>
        ) : postmockOfferLive && activePostmockOffer ? (
          <PostmockResultsExamPassCheckoutButton
            attemptSeed={attemptSeed}
            checkoutSource={`postmock_offer:${mockSlug}:${placement}:paywall:checkout`}
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#18140f] px-5 py-3 text-base font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
            deckSlug={deckSlug}
            mockSlug={mockSlug}
            offer={activePostmockOffer}
          />
        ) : (
          <ExamPassCheckoutCta
            access={accessUi}
            checkoutLabel={french ? FR_EXAMEN_CIVIQUE_CHECKOUT_BUTTON : undefined}
            checkoutPath={mockPassCheckoutUrl}
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#18140f] px-5 py-3 text-base font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
            onActivate={() =>
              trackMockEvent({
                name: "mock_pass_checkout_click",
                deckSlug,
                mockSlug,
                source: `mock:${mockSlug}:pass:checkout:${placement}`,
                destinationUrl: mockPassCheckoutUrl,
              })
            }
          />
        )}

        <ExamPassWhatsInside
          cardCount={deckCardCount}
          deckSlug={deckSlug}
          includesAnkiDeck={includesAnkiDeck}
          locale={french ? "fr" : undefined}
          questionCount={questionCount}
        />
        <p className="text-xs leading-5 text-[#5f5749]">{oneTimeLifetimeAccessNote}</p>

        <p className="text-sm leading-6 text-[#4f493e]">
          Already bought?{" "}
          <Link className="font-medium text-[#1f3a5f] underline underline-offset-2" href={loginNext}>
            Sign in with email
          </Link>
        </p>

        <MockPassKeyForm
          deckSlug={deckSlug}
          mockSlug={mockSlug}
          onRedeemed={onRedeemed}
          placement={placement}
          summaryClassName="text-xs font-medium text-[#5f5749]"
          useStripeCheckout={useStripeCheckout}
        />

        {bankCarouselHref ? (
          <div className="space-y-2 border-t border-[#18140f]/10 pt-4">
            <a
              className="inline-flex min-h-11 items-center text-sm font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-4 hover:decoration-[#1f3a5f]"
              href={bankCarouselHref}
            >
              Study as flashcards (free preview)
            </a>
            {bankTopicLine ? (
              <p className="text-sm leading-6 text-[#4f493e]">{bankTopicLine}.</p>
            ) : null}
          </div>
        ) : null}

        {deckOffer && !activeLabel ? (
          <Link
            className="block text-center text-sm font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 hover:text-[#18140f]"
            href={deckOffer.href}
          >
            {deckOffer.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/** Full-screen dialog: opens when Start is clicked and the free diagnostic (or pass) is spent. */
export function MockPassPaywallModal({
  onClose,
  ...props
}: MockPassPaywallProps & { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const closeButton = panelRef.current?.querySelector<HTMLElement>('button[aria-label="Close paywall"]');
    closeButton?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#18140f]/45 p-0 sm:items-center sm:p-6">
      <button
        aria-label="Close paywall"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />
      <div
        aria-modal="true"
        className="relative z-10 max-h-[min(92vh,48rem)] w-full max-w-lg overflow-y-auto rounded-t-3xl shadow-2xl sm:rounded-3xl"
        ref={panelRef}
        role="dialog"
      >
        <MockPassPaywall {...props} onClose={onClose} />
      </div>
    </div>
  );
}