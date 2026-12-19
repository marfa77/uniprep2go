"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { claimGoogleAdsPurchaseConversion } from "@/lib/google-ads-purchase-dedupe";
import { fireGoogleAdsPurchaseConversion } from "@/lib/gtag";
import { notifyProductAccessRefresh } from "@/lib/mock-exams/client-access";
import { examPassPdfSlug } from "@/lib/exam-pass-materials";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

type CompleteState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | {
      status: "ready";
      kind: string;
      deckSlug: string | null;
      downloadToken: string | null;
      downloadPath: string | null;
      activationKey: string | null;
      telegramStudyUrl: string | null;
      returnPath: string;
      mockPassUnlocked: boolean;
      catalogUnlocked: boolean;
    };

function ActivationKeyBlock({ activationKey, label }: { activationKey: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(activationKey);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="space-y-2 rounded-xl border border-[#1f3a5f]/25 bg-white/80 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-[#1f3a5f]">{label}</p>
      <p className="break-all font-mono text-sm text-[#18140f]" data-clarity-mask="true">
        {activationKey}
      </p>
      <button className={btnSecondary} onClick={() => void copy()} type="button">
        {copied ? "Copied" : "Copy key"}
      </button>
      <p className="text-xs leading-5 text-[#5f5749]">
        Save this key — paste it on another browser or device when prompted on the mock paywall or question bank.
      </p>
    </div>
  );
}

export function StripeCheckoutComplete({ sessionId }: { sessionId: string }) {
  const [state, setState] = useState<CompleteState>({ status: "loading" });
  const [downloadTriggered, setDownloadTriggered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/stripe/complete?session_id=${encodeURIComponent(sessionId)}`, {
          cache: "no-store",
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          message?: string;
          kind?: string;
          deckSlug?: string | null;
          downloadToken?: string | null;
          downloadPath?: string | null;
          activationKey?: string | null;
          telegramStudyUrl?: string | null;
          returnPath?: string;
          mockPassUnlocked?: boolean;
          catalogUnlocked?: boolean;
          purchaseConversion?: {
            sessionId: string;
            value: number;
            currency: string;
          } | null;
        };
        if (cancelled) return;
        if (!res.ok || !data.ok) {
          setState({ status: "error", message: data.message ?? "Could not verify your order." });
          return;
        }
        setState({
          status: "ready",
          kind: data.kind ?? "deck",
          deckSlug: data.deckSlug ?? null,
          downloadToken: data.downloadToken ?? null,
          downloadPath: data.downloadPath ?? null,
          activationKey: data.activationKey ?? null,
          telegramStudyUrl: data.telegramStudyUrl ?? null,
          returnPath: data.returnPath ?? "/",
          mockPassUnlocked: Boolean(data.mockPassUnlocked),
          catalogUnlocked: Boolean(data.catalogUnlocked),
        });
        if (data.kind === "mock_pass" || data.kind === "bank_pass" || data.kind === "exam_pass") {
          notifyProductAccessRefresh();
        }
        const purchase = data.purchaseConversion;
        if (
          purchase &&
          typeof purchase.value === "number" &&
          purchase.sessionId &&
          claimGoogleAdsPurchaseConversion(purchase.sessionId)
        ) {
          fireGoogleAdsPurchaseConversion({
            sessionId: purchase.sessionId,
            value: purchase.value,
            currency: purchase.currency,
          });
        }
      } catch {
        if (!cancelled) setState({ status: "error", message: "Network error. Refresh this page to try again." });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  useEffect(() => {
    if (state.status !== "ready" || downloadTriggered) return;

    const triggerDeckDownload = () => {
      if (state.kind === "deck" && state.downloadPath) {
        setDownloadTriggered(true);
        window.setTimeout(() => {
          window.location.assign(state.downloadPath!);
        }, 400);
      }
    };

    const triggerCatalogDeckDownload = () => {
      if (state.kind === "catalog_key" && state.deckSlug) {
        setDownloadTriggered(true);
        window.setTimeout(() => {
          window.location.assign(`/api/catalog-key/download?slug=${encodeURIComponent(state.deckSlug!)}`);
        }, 600);
      }
    };

    triggerDeckDownload();
    triggerCatalogDeckDownload();
  }, [state, downloadTriggered]);

  if (state.status === "loading") {
    return <p className="text-sm text-[#4f493e]">Confirming payment and preparing your download…</p>;
  }

  if (state.status === "error") {
    return (
      <div className="space-y-4">
        <p className="text-sm text-[#7a2e2e]" role="alert">
          {state.message}
        </p>
        <Link className={btnSecondary} href="/">
          Back to home
        </Link>
      </div>
    );
  }

  const includesPdf = state.kind === "exam_pass" && state.deckSlug && examPassPdfSlug(state.deckSlug);
  const downloadHref =
    state.downloadPath ??
    (state.kind === "catalog_key" && state.deckSlug
      ? `/api/catalog-key/download?slug=${encodeURIComponent(state.deckSlug)}`
      : null);

  const downloadAgain = () => {
    if (state.downloadPath) {
      window.location.assign(state.downloadPath);
      return;
    }
    if (state.kind === "catalog_key" && state.deckSlug) {
      window.location.assign(`/api/catalog-key/download?slug=${encodeURIComponent(state.deckSlug)}`);
      return;
    }
    void fetch(`/api/stripe/complete?session_id=${encodeURIComponent(sessionId)}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { downloadPath?: string; downloadToken?: string }) => {
        const path =
          data.downloadPath ??
          (data.downloadToken ? `/api/stripe/download?token=${encodeURIComponent(data.downloadToken)}` : null);
        if (path) window.location.assign(path);
      });
  };

  return (
    <div className="mx-auto max-w-lg space-y-5 rounded-2xl border border-[#1f3a5f]/20 bg-[#f7f3ea] p-6">
      <h1 className="text-2xl font-semibold text-[#18140f]">Thank you</h1>
      {state.kind === "exam_pass" ? (
        <>
          <p className="text-sm leading-6 text-[#4f493e]">
            Your Exam Pass is active on this browser. On another device, sign in with your email at{" "}
            <Link className="font-medium text-[#1f3a5f] underline underline-offset-2" href="/login">
              /login
            </Link>
            .
            {downloadHref && (includesPdf
              ? " Unzip the download to open the PDF and import the .apkg file into Anki."
              : " Your Anki deck download is ready below.")}
            {state.telegramStudyUrl ? " Telegram study is linked from the button below." : ""}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {downloadHref ? (
              <a className={btnPrimary} href={downloadHref}>
                {includesPdf ? "Download Anki + PDF (ZIP)" : "Download deck"}
              </a>
            ) : null}
            {state.telegramStudyUrl ? (
              <a
                className={downloadHref ? btnSecondary : btnPrimary}
                href={state.telegramStudyUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Open in Telegram
              </a>
            ) : null}
            <Link className={btnSecondary} href={state.returnPath || "/mock-exams"}>
              Back to this exam
            </Link>
          </div>
        </>
      ) : state.kind === "mock_pass" ? (
        <p className="text-sm leading-6 text-[#4f493e]">
          Your Mock Pass is active on this browser. Copy the activation key below for other devices, or paste it on any
          mock paywall.
        </p>
      ) : state.kind === "bank_pass" ? (
        <p className="text-sm leading-6 text-[#4f493e]">
          Your Bank Pass is active on this browser. Copy the activation key below, or paste it on any question-bank
          carousel paywall. Return to the carousel tab you had open or use the link below.
        </p>
      ) : state.kind === "catalog_key" ? (
        <p className="text-sm leading-6 text-[#4f493e]">
          Payment confirmed. Your file download starts in a moment. This purchase unlocks every Anki deck and PDF on this
          browser — open any deck page to download again.
        </p>
      ) : (
        <p className="text-sm leading-6 text-[#4f493e]">
          Payment confirmed. Use the download link below — your file should start automatically in a moment. Bookmark
          this order page for a fresh link.
        </p>
      )}

      {state.activationKey &&
      (state.kind === "mock_pass" || state.kind === "bank_pass" || state.kind === "exam_pass") ? (
        <ActivationKeyBlock
          activationKey={state.activationKey}
          label={
            state.kind === "exam_pass"
              ? "Backup key"
              : state.kind === "mock_pass"
                ? "Exam Pass activation key"
                : "Bank Pass activation key"
          }
        />
      ) : null}

      {state.kind !== "exam_pass" ? (
        <p className="text-xs leading-5 text-[#5f5749]">
          Lost your key?{" "}
          <Link className="font-medium text-[#1f3a5f] underline underline-offset-2" href="/login">
            Sign in with your email
          </Link>{" "}
          to open every purchase on this address.
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {state.kind === "exam_pass" ? null : downloadHref ? (
          <a className={btnPrimary} href={downloadHref}>
            Download now
          </a>
        ) : null}
        {(state.kind === "deck" || state.kind === "catalog_key") && downloadHref ? (
          <button className={btnSecondary} onClick={downloadAgain} type="button">
            Download again
          </button>
        ) : null}
        {state.kind === "exam_pass" ? null : state.kind === "mock_pass" ? (
          <Link className={btnPrimary} href={state.returnPath || "/mock-exams"}>
            Open mock exams
          </Link>
        ) : state.kind === "bank_pass" ? (
          <Link className={btnPrimary} href={state.returnPath || "/mock-exams"}>
            Back to question bank
          </Link>
        ) : (
          <Link className={btnSecondary} href={state.returnPath || "/decks"}>
            Back to product
          </Link>
        )}
      </div>
      {state.kind === "deck" && state.downloadPath ? (
        <p className="text-xs leading-5 text-[#5f5749]">
          Download links expire after 15 minutes for security. Refresh this page to issue a new signed link on the same
          origin as checkout.
        </p>
      ) : null}
    </div>
  );
}