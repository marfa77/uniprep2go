"use client";

import { useState } from "react";
import { ActivationKeyCollapsible } from "./activation-key-collapsible";
import { notifyProductAccessRefresh } from "@/lib/mock-exams/client-access";
import { trackMockEvent } from "./mock-analytics";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import { getCivicMockFlowCopy } from "@/lib/mock-exams/civic-mock-flow-copy";
import { resolveCivicClientErrorMessage } from "@/lib/mock-exams/civic-mock-client-error-locale";

export function MockPassKeyForm({
  placement,
  mockSlug,
  deckSlug,
  onRedeemed,
  summaryClassName,
  haveKeySummary,
  uiLocale,
  useStripeCheckout: _useStripeCheckout,
}: {
  placement: "landing" | "retake" | "start";
  mockSlug: string;
  deckSlug: string;
  onRedeemed: (remaining: number) => void;
  summaryClassName?: string;
  haveKeySummary?: string;
  uiLocale?: MockRunnerUiLocale;
  useStripeCheckout: boolean;
}) {
  const flow = uiLocale && uiLocale !== "en" ? getCivicMockFlowCopy(uiLocale) : null;
  const [licenseKey, setLicenseKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function redeem() {
    setBusy(true);
    setError(null);
    try {
      const trimmed = licenseKey.trim();
      const endpoint = /^uniprep-exam-/i.test(trimmed)
        ? "/api/exam-sku/redeem"
        : "/api/mock-exams/pass/redeem";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          endpoint.includes("exam-sku") ? { licenseKey: trimmed, examSlug: mockSlug } : { licenseKey: trimmed },
        ),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        remaining?: number;
        alreadyRedeemed?: boolean;
      };
      if (!res.ok || !data.ok) {
        setError(
          resolveCivicClientErrorMessage(uiLocale, {
            kind: "key_redeem",
            message: data.message,
          }),
        );
        return;
      }
      const remaining =
        typeof data.remaining === "number"
          ? data.remaining
          : endpoint.includes("exam-sku")
            ? 999
            : 0;
      if (remaining <= 0) {
        setError(
          flow?.keyExhausted ||
            "This key is valid, but all its attempts are already used. Get a new Exam Pass to continue.",
        );
        return;
      }
      setLicenseKey("");
      trackMockEvent({
        name: "mock_pass_redeem_success",
        deckSlug,
        mockSlug,
        source: `mock:${mockSlug}:pass:redeem:${data.alreadyRedeemed ? "existing" : "new"}:left:${remaining}`,
      });
      notifyProductAccessRefresh();
      onRedeemed(remaining);
    } catch {
      setError(flow?.keyNetworkError || "Network error. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ActivationKeyCollapsible
      id={`mock-pass-key-wrap-${placement}`}
      summaryClassName={summaryClassName}
      summaryLabel={haveKeySummary}
    >
      <div className="space-y-2">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            autoComplete="off"
            className="min-h-11 w-full rounded-xl border border-[#18140f]/15 bg-[#fffaf0] px-3 font-mono text-sm text-[#18140f] outline-none focus-visible:border-[#1f3a5f] focus-visible:ring-2 focus-visible:ring-[#1f3a5f]/25"
            data-clarity-mask="true"
            id={`mock-pass-key-${placement}`}
            onChange={(event) => setLicenseKey(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && licenseKey.trim() && !busy) void redeem();
            }}
            placeholder={flow?.activationKeyPlaceholder || "Activation key"}
            spellCheck={false}
            value={licenseKey}
          />
          <button
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[#18140f]/20 bg-[#fffaf0] px-4 text-sm font-semibold transition hover:border-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] disabled:opacity-50"
            disabled={busy || !licenseKey.trim()}
            onClick={() => void redeem()}
            type="button"
          >
            {busy
              ? flow?.activationKeyChecking || "Checking…"
              : flow?.activationKeyUnlock || "Unlock"}
          </button>
        </div>
        {error ? (
          <p className="text-sm text-[#7a2e2e]" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </ActivationKeyCollapsible>
  );
}