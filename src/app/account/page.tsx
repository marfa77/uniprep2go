import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AccountLogoutButton } from "@/components/buyer/account-logout-button";
import { getBuyerSession } from "@/lib/buyer/get-buyer-session";
import { stripePurchaseLabel } from "@/lib/buyer/purchase-label";
import { examPassPdfSlug } from "@/lib/exam-pass-materials";
import { listStripePurchasesByEmail } from "@/lib/buyer/purchases-by-email";
import { backfillStripePurchasesForEmail } from "@/lib/buyer/stripe-email-backfill";
import { issueTelegramStudyStartLink } from "@/lib/study/issue-telegram-study-link";
import { leafPageTitle } from "@/lib/seo";
import { btnPrimary, btnSecondary } from "@/lib/ui-button-classes";
import type { StripePurchaseRecord } from "@/lib/stripe/fulfillment-store";

export const metadata: Metadata = {
  title: leafPageTitle("Your purchases"),
  robots: { index: false, follow: true },
};

async function telegramLinkForExamPass(record: StripePurchaseRecord): Promise<string | null> {
  if (record.kind !== "exam_pass" || !record.examSlug || !record.activationKey) return null;
  return issueTelegramStudyStartLink({
    examSlug: record.examSlug,
    deckSlug: record.deckSlug,
    activationKey: record.activationKey,
    saleId: record.sessionId,
  });
}

export default async function AccountPage() {
  const session = await getBuyerSession();
  if (!session) {
    redirect("/login?next=/account");
  }

  await backfillStripePurchasesForEmail(session.email);
  const purchases = await listStripePurchasesByEmail(session.email);

  const rows = await Promise.all(
    purchases.map(async (record) => ({
      record,
      label: stripePurchaseLabel(record),
      telegramUrl: await telegramLinkForExamPass(record),
    })),
  );

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl text-ink">Your purchases</h1>
            <p className="mt-2 text-sm text-muted" data-clarity-mask="true">
              Signed in as {session.email}
            </p>
          </div>
          <AccountLogoutButton />
        </div>

        {rows.length === 0 ? (
          <p className="mt-10 text-sm leading-6 text-muted">
            No purchases are indexed for this email yet. If you just paid, wait a minute and refresh. Otherwise
            use the same address shown on your Stripe receipt.
          </p>
        ) : (
          <ul className="mt-10 space-y-6">
            {rows.map(({ record, label, telegramUrl }) => (
              <li
                className="rounded-2xl border border-line bg-paper/80 p-5"
                key={record.sessionId}
              >
                <p className="font-medium text-ink">{label}</p>
                <p className="mt-1 text-xs text-muted">
                  {new Date(record.fulfilledAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>

                {record.kind === "exam_pass" && record.examSlug ? (
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    <Link className={btnPrimary} href={`/mock-exams/${record.examSlug}`}>
                      Open practice test
                    </Link>
                    <Link className={btnSecondary} href={`/mock-exams/${record.examSlug}/cards`}>
                      Question flips
                    </Link>
                    {record.deckSlug ? (
                      <a
                        className={btnSecondary}
                        href={`/api/account/deck-download?session_id=${encodeURIComponent(record.sessionId)}`}
                      >
                        {examPassPdfSlug(record.deckSlug) ? "Download Anki + PDF (ZIP)" : "Download Anki deck"}
                      </a>
                    ) : null}
                    {telegramUrl ? (
                      <a className={btnSecondary} href={telegramUrl} rel="noopener noreferrer" target="_blank">
                        Connect Telegram
                      </a>
                    ) : null}
                  </div>
                ) : null}

                {record.kind === "deck" && record.deckSlug ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      className={btnPrimary}
                      href={`/api/account/deck-download?session_id=${encodeURIComponent(record.sessionId)}`}
                    >
                      Download
                    </a>
                    <Link className={btnSecondary} href={`/decks/${record.deckSlug}`}>
                      Deck page
                    </Link>
                  </div>
                ) : null}

                {record.kind === "mock_pass" ? (
                  <Link className={`${btnPrimary} mt-4 inline-flex`} href="/mock-exams">
                    Open mock exams
                  </Link>
                ) : null}

                {record.kind === "catalog_key" ? (
                  <Link className={`${btnPrimary} mt-4 inline-flex`} href="/decks">
                    Browse decks
                  </Link>
                ) : null}

                <p className="mt-3">
                  <Link
                    className="text-xs font-medium text-[#1f3a5f] underline underline-offset-2"
                    href={`/checkout/complete?session_id=${encodeURIComponent(record.sessionId)}`}
                  >
                    Order details
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        )}
      </main>
      <SiteFooter />
    </>
  );
}