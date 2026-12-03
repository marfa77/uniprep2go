"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MOCK_PASS_OFFER, MOCK_PASS_PRICE_USD } from "@/lib/mock-exams/mock-pass";
import type { MockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import type { FreeAttemptRecord } from "@/lib/mock-exams/free-attempt";
import { FREE_DIAGNOSTIC_QUESTIONS } from "@/lib/mock-exams/free-diagnostic";
import { mockSessionModeLabel } from "@/lib/mock-exams/session-mode";
import { trackMockEvent } from "./mock-analytics";

type MockPassPaywallProps = {
  mockSlug: string;
  deckSlug: string;
  /** Where the paywall is shown — landing start or results retake. */
  placement: "landing" | "retake";
  freeAttempt: FreeAttemptRecord | null;
  /** True when this browser already redeemed a key whose attempts are spent. */
  passExhausted: boolean;
  onRedeemed: (remaining: number) => void;
  /** Optional close control when rendered as a modal. */
  onClose?: () => void;
  questionCount?: number;
  bankCarouselHref?: string | null;
  /** Repair-plan topic names, when this browser already has a result. */
  bankTopicLine?: string | null;
  deckOffer?: { href: string; label: string } | null;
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

export function MockPassKeyForm({
  placement,
  mockSlug,
  deckSlug,
  onRedeemed,
  useStripeCheckout,
}: {
  placement: "landing" | "retake" | "start";
  mockSlug: string;
  deckSlug: string;
  onRedeemed: (remaining: number) => void;
  useStripeCheckout: boolean;
}) {
  const [licenseKey, setLicenseKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function redeem() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/mock-exams/pass/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        remaining?: number;
        alreadyRedeemed?: boolean;
      };
      if (!res.ok || !data.ok) {
        setError(data.message || "Could not unlock with this key.");
        return;
      }
      const remaining = typeof data.remaining === "number" ? data.remaining : 0;
      if (remaining <= 0) {
        setError("This key is valid, but all its attempts are already used. Get a new Mock Pass to continue.");
        return;
      }
      setLicenseKey("");
      trackMockEvent({
        name: "mock_pass_redeem_success",
        deckSlug,
        mockSlug,
        source: `mock:${mockSlug}:pass:redeem:${data.alreadyRedeemed ? "existing" : "new"}:left:${remaining}`,
      });
      onRedeemed(remaining);
    } catch {
      setError("Network error. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[#18140f]" htmlFor={`mock-pass-key-${placement}`}>
        {useStripeCheckout
          ? "Have an activation key? Paste your Mock Pass key"
          : "Have a key? Paste your Mock Pass license key (Gumroad or legacy)"}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          autoComplete="off"
          className="min-h-12 w-full rounded-xl border border-[#18140f]/15 bg-[#fffaf0] px-4 font-mono text-sm text-[#18140f] outline-none focus-visible:border-[#1f3a5f] focus-visible:ring-2 focus-visible:ring-[#1f3a5f]/25"
          id={`mock-pass-key-${placement}`}
          onChange={(event) => setLicenseKey(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && licenseKey.trim() && !busy) void redeem();
          }}
          placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX"
          spellCheck={false}
          value={licenseKey}
        />
        <button
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-[#18140f]/20 bg-[#fffaf0] px-5 text-sm font-semibold transition hover:border-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] disabled:opacity-50"
          disabled={busy || !licenseKey.trim()}
          onClick={() => void redeem()}
          type="button"
        >
          {busy ? "Checking…" : "Unlock attempts"}
        </button>
      </div>
      {error ? (
        <p className="text-sm text-[#7a2e2e]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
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
  bankCarouselHref = null,
  bankTopicLine = null,
  deckOffer = null,
  mockPassCheckoutUrl,
  useStripeCheckout,
}: MockPassPaywallProps) {
  const titleId = useId();
  useEffect(() => {
    trackMockEvent({
      name: "mock_paywall_view",
      deckSlug,
      mockSlug,
      source: `mock:${mockSlug}:paywall:${placement}:${passExhausted ? "exhausted" : "free_used"}`,
    });
  }, [deckSlug, mockSlug, passExhausted, placement]);

  const freeAttemptLabel = formatFreeAttempt(freeAttempt);

  return (
    <section
      aria-labelledby={titleId}
      className="space-y-5 rounded-2xl border border-[#1f3a5f]/20 bg-[#f7f3ea] p-4 sm:p-6"
      id="mock-pass"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">Next step</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#18140f]" id={titleId}>
            {passExhausted
              ? `All attempts on your Mock Pass are used`
              : "Your free diagnostic on this browser is used"}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#4f493e]">
            {passExhausted
              ? `Paste the same key again to switch it to unlimited access, or get ${MOCK_PASS_OFFER}.`
              : `The first attempt is a free ${FREE_DIAGNOSTIC_QUESTIONS}-question diagnostic — one on any exam, in either mode${
                  freeAttemptLabel ? ` (yours: ${freeAttemptLabel})` : ""
                }. Full-length mocks and retakes are ${MOCK_PASS_OFFER}.`}
          </p>
        </div>
        {onClose ? (
          <button
            aria-label="Close"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#18140f]/15 text-lg leading-none text-[#4f493e] transition hover:border-[#18140f] hover:text-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        ) : null}
      </div>

      <div className="space-y-3">
        <a
          className="flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl bg-[#18140f] px-5 py-4 text-[#fffaf0] transition hover:bg-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f]"
          href={mockPassCheckoutUrl}
          rel={useStripeCheckout ? undefined : "noopener noreferrer"}
          target={useStripeCheckout ? undefined : "_blank"}
          onClick={() =>
            trackMockEvent({
              name: "mock_pass_checkout_click",
              deckSlug,
              mockSlug,
              source: `mock:${mockSlug}:pass:checkout:${placement}`,
              destinationUrl: mockPassCheckoutUrl,
            })
          }
        >
          <span className="text-left">
            <span className="block text-base font-semibold">
              {questionCount ? `Take the full ${questionCount}-question mock` : "Get unlimited mocks"}
            </span>
            <span className="mt-0.5 block text-xs text-[#fffaf0]/80">
              Unlimited attempts on any exam · {useStripeCheckout ? "Stripe checkout" : "Gumroad"}
            </span>
          </span>
          <span className="text-2xl font-bold tabular-nums tracking-tight">${MOCK_PASS_PRICE_USD}</span>
        </a>

        <p className="text-xs leading-5 text-[#5f5749]">
          {useStripeCheckout
            ? "After checkout you return with an activation key on the order page. This browser unlocks automatically — save that link. Email only sends when Resend is configured."
            : "Your Mock Pass key appears on the Gumroad receipt page and in the receipt email. Paste it below — this tab stays open."}{" "}
          Legacy Gumroad keys still work — paste below.
        </p>
        <MockPassKeyForm
          deckSlug={deckSlug}
          mockSlug={mockSlug}
          onRedeemed={onRedeemed}
          placement={placement}
          useStripeCheckout={useStripeCheckout}
        />

        {bankCarouselHref ? (
          <div className="space-y-2 border-t border-[#18140f]/10 pt-4">
            <a
              className="flex min-h-14 w-full items-center justify-center rounded-2xl border border-[#1F3A5F] bg-[#fffaf0] px-5 text-base font-semibold text-[#1F3A5F] transition hover:bg-[#1F3A5F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A5F]"
              href={bankCarouselHref}
            >
              Flip the question bank
            </a>
            <p className="text-center text-sm leading-6 text-[#4f493e]">
              {bankTopicLine ? `${bankTopicLine}. ` : ""}
              Nine cards are free. No price until those nine are done.
            </p>
          </div>
        ) : null}

        {deckOffer ? (
          <a
            className="block text-center text-sm font-medium text-[#4f493e] underline decoration-[#18140f]/20 underline-offset-4 hover:text-[#18140f]"
            href={deckOffer.href}
          >
            {deckOffer.label}
          </a>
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
    const closeButton = panelRef.current?.querySelector<HTMLElement>('button[aria-label="Close"]');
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
        aria-label="Dismiss Mock Pass"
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
