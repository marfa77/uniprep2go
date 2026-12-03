"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";

type CompleteState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | {
      status: "ready";
      kind: string;
      deckSlug: string | null;
      downloadToken: string | null;
      returnPath: string;
      mockPassUnlocked: boolean;
      catalogUnlocked: boolean;
    };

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
          returnPath?: string;
          mockPassUnlocked?: boolean;
          catalogUnlocked?: boolean;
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
          returnPath: data.returnPath ?? "/",
          mockPassUnlocked: Boolean(data.mockPassUnlocked),
          catalogUnlocked: Boolean(data.catalogUnlocked),
        });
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
    if (state.kind === "deck" && state.downloadToken) {
      setDownloadTriggered(true);
      window.location.assign(`/api/stripe/download?token=${encodeURIComponent(state.downloadToken)}`);
    }
    if (state.kind === "catalog_key" && state.deckSlug) {
      setDownloadTriggered(true);
      window.location.assign(`/api/catalog-key/download?slug=${encodeURIComponent(state.deckSlug)}`);
    }
    if (state.kind === "mock_pass" && state.mockPassUnlocked) {
      const t = window.setTimeout(() => {
        window.location.assign(state.returnPath || "/mock-exams");
      }, 1200);
      return () => window.clearTimeout(t);
    }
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

  const downloadAgain = () => {
    if (state.kind === "deck" && state.downloadToken) {
      window.location.assign(`/api/stripe/download?token=${encodeURIComponent(state.downloadToken)}`);
      return;
    }
    if (state.kind === "catalog_key" && state.deckSlug) {
      window.location.assign(`/api/catalog-key/download?slug=${encodeURIComponent(state.deckSlug)}`);
      return;
    }
    void fetch(`/api/stripe/complete?session_id=${encodeURIComponent(sessionId)}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { downloadToken?: string }) => {
        if (data.downloadToken) {
          window.location.assign(`/api/stripe/download?token=${encodeURIComponent(data.downloadToken)}`);
        }
      });
  };

  return (
    <div className="mx-auto max-w-lg space-y-5 rounded-2xl border border-[#1f3a5f]/20 bg-[#f7f3ea] p-6">
      <h1 className="text-2xl font-semibold text-[#18140f]">Thank you</h1>
      {state.kind === "mock_pass" ? (
        <p className="text-sm leading-6 text-[#4f493e]">
          Your Mock Pass is active on this browser. Bookmark this page — it is your proof of purchase if email is not
          configured.
        </p>
      ) : state.kind === "catalog_key" ? (
        <p className="text-sm leading-6 text-[#4f493e]">
          Your catalog purchase unlocks every Anki deck and PDF on this browser. The file should download automatically;
          use Download again if it did not start. Bookmark this order page.
        </p>
      ) : (
        <p className="text-sm leading-6 text-[#4f493e]">
          Payment confirmed. Your file should download automatically. Bookmark this order page for Download again — email
          is only sent when Resend is configured.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {(state.kind === "deck" || state.kind === "catalog_key") && (
          <button className={btnPrimary} onClick={downloadAgain} type="button">
            Download again
          </button>
        )}
        {state.kind === "mock_pass" ? (
          <Link className={btnPrimary} href={state.returnPath || "/mock-exams"}>
            Open mock exams
          </Link>
        ) : (
          <Link className={btnSecondary} href={state.returnPath || "/decks"}>
            Back to product
          </Link>
        )}
      </div>
      <p className="text-xs leading-5 text-[#5f5749]">
        Download links expire after 15 minutes for security. Open this page again or use the email we sent to get a new
        link.
      </p>
    </div>
  );
}