import { cookies } from "next/headers";
import { getStripe } from "@/lib/stripe/client";
import { isStripeConfigured } from "@/lib/stripe/config";
import { fulfillCheckoutSession, isCheckoutSessionPaid } from "@/lib/stripe/fulfillment";
import { issueStripeDownloadToken } from "@/lib/stripe/download-token";
import { CATALOG_KEY_COOKIE, CATALOG_KEY_COOKIE_MAX_AGE } from "@/lib/catalog-key";
import { signCatalogKeySession } from "@/lib/catalog-key-token";
import { BANK_PASS_COOKIE, BANK_PASS_COOKIE_MAX_AGE, signBankPassSession } from "@/lib/bank-pass-token";
import { MOCK_PASS_COOKIE, MOCK_PASS_COOKIE_MAX_AGE, signMockPassSession } from "@/lib/mock-pass-token";
import {
  EXAM_PASS_COOKIE,
  EXAM_PASS_COOKIE_MAX_AGE,
  mergeExamPassSession,
} from "@/lib/exam-pass-token";
import { hashExamPassKey } from "@/lib/exam-pass-store";
import { issueTelegramStudyStartLink } from "@/lib/study/issue-telegram-study-link";
import { isDeckLoadedInStudyBot } from "@/lib/study/deck-manifest";
import { isStripePayments } from "@/lib/payments-provider";
import { hashMockPassKey } from "@/lib/gumroad-mock-pass-license";
import {
  STRIPE_PENDING_CHECKOUT_SESSION_COOKIE,
  resolveCheckoutSessionId,
} from "@/lib/stripe/session-cookie";

export const dynamic = "force-dynamic";

function clearPendingCheckoutCookie(jar: Awaited<ReturnType<typeof cookies>>) {
  jar.set(STRIPE_PENDING_CHECKOUT_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

/** Server-verifies the session, fulfills if needed, sets cookies, returns download token for decks. */
export async function GET(request: Request) {
  if (!isStripePayments()) {
    return Response.json({ ok: false, message: "Stripe is not the active payments provider." }, { status: 404 });
  }
  if (!isStripeConfigured()) {
    return Response.json({ ok: false, message: "Stripe is not configured." }, { status: 503 });
  }

  const url = new URL(request.url);
  const jar = await cookies();
  const sessionId = resolveCheckoutSessionId(
    url.searchParams.get("session_id") ?? undefined,
    jar.get(STRIPE_PENDING_CHECKOUT_SESSION_COOKIE)?.value,
  );
  if (!sessionId) {
    return Response.json({ ok: false, message: "Missing session_id." }, { status: 400 });
  }

  let session;
  try {
    session = await getStripe().checkout.sessions.retrieve(sessionId);
  } catch (error) {
    console.error("[stripe/complete] retrieve failed", error);
    return Response.json({ ok: false, message: "Could not verify payment." }, { status: 400 });
  }

  if (!isCheckoutSessionPaid(session)) {
    return Response.json(
      { ok: false, message: "Payment is not complete yet.", paymentStatus: session.payment_status },
      { status: 402 },
    );
  }

  const fulfilled = await fulfillCheckoutSession(session);
  if (!fulfilled.ok) {
    return Response.json({ ok: false, message: fulfilled.reason }, { status: 400 });
  }

  let downloadToken = fulfilled.downloadToken;

  if (fulfilled.kind === "mock_pass" && fulfilled.mockPassLicenseHash) {
    const token = signMockPassSession(fulfilled.mockPassLicenseHash);
    if (token) {
      jar.set(MOCK_PASS_COOKIE, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: MOCK_PASS_COOKIE_MAX_AGE,
      });
    }
  }

  if (fulfilled.kind === "exam_pass" && fulfilled.examPassLicenseHash && fulfilled.examSlug) {
    const examToken = mergeExamPassSession(
      jar.get(EXAM_PASS_COOKIE)?.value,
      fulfilled.examSlug,
      fulfilled.examPassLicenseHash,
    );
    if (examToken) {
      jar.set(EXAM_PASS_COOKIE, examToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: EXAM_PASS_COOKIE_MAX_AGE,
      });
    }
  }

  if (fulfilled.kind === "bank_pass" && fulfilled.bankPassLicenseHash) {
    const bankToken = signBankPassSession(fulfilled.bankPassLicenseHash);
    if (bankToken) {
      jar.set(BANK_PASS_COOKIE, bankToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: BANK_PASS_COOKIE_MAX_AGE,
      });
    }
  }

  if (fulfilled.kind === "catalog_key" && fulfilled.catalogLicenseKey) {
    const catalogToken = signCatalogKeySession(fulfilled.catalogLicenseKey);
    if (catalogToken) {
      jar.set(CATALOG_KEY_COOKIE, catalogToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: CATALOG_KEY_COOKIE_MAX_AGE,
      });
    }
  }

  if ((fulfilled.kind === "deck" || fulfilled.kind === "exam_pass") && fulfilled.deckSlug) {
    if (!downloadToken) {
      downloadToken = await issueStripeDownloadToken({
        sessionId,
        deckSlug: fulfilled.deckSlug,
        email: fulfilled.email,
      });
    }
  }

  clearPendingCheckoutCookie(jar);

  const returnPath =
    typeof session.metadata?.return_path === "string" && session.metadata.return_path.startsWith("/")
      ? session.metadata.return_path
      : fulfilled.kind === "exam_pass"
        ? fulfilled.examSlug
          ? `/mock-exams/${fulfilled.examSlug}`
          : "/mock-exams"
        : fulfilled.kind === "mock_pass" || fulfilled.kind === "bank_pass"
          ? "/mock-exams"
          : fulfilled.deckSlug
          ? `/decks/${fulfilled.deckSlug}`
          : "/";

  const downloadPath = downloadToken
    ? `/api/stripe/download?token=${encodeURIComponent(downloadToken)}`
    : null;

  const amountTotalCents =
    typeof session.amount_total === "number" ? session.amount_total : null;
  const purchaseCurrency =
    typeof session.currency === "string" && session.currency.trim()
      ? session.currency.trim().toUpperCase()
      : "USD";

  let telegramStudyUrl: string | null = null;
  if (
    fulfilled.kind === "exam_pass" &&
    fulfilled.activationKey &&
    fulfilled.examSlug &&
    isDeckLoadedInStudyBot(fulfilled.deckSlug)
  ) {
    telegramStudyUrl = await issueTelegramStudyStartLink({
      examSlug: fulfilled.examSlug,
      deckSlug: fulfilled.deckSlug,
      activationKey: fulfilled.activationKey,
      saleId: sessionId,
    }).catch(() => null);
  }

  return Response.json({
    ok: true,
    kind: fulfilled.kind,
    deckSlug: fulfilled.deckSlug,
    downloadToken,
    downloadPath,
    activationKey:
      fulfilled.kind === "mock_pass" ||
      fulfilled.kind === "bank_pass" ||
      fulfilled.kind === "exam_pass"
        ? fulfilled.activationKey
        : null,
    telegramStudyUrl,
    returnPath,
    examSlug: fulfilled.examSlug,
    mockPassUnlocked: fulfilled.kind === "mock_pass",
    bankPassUnlocked: fulfilled.kind === "bank_pass",
    examPassUnlocked: fulfilled.kind === "exam_pass",
    catalogUnlocked: fulfilled.kind === "catalog_key",
    licenseHash:
      fulfilled.kind === "mock_pass" && fulfilled.activationKey
        ? hashMockPassKey(fulfilled.activationKey)
        : undefined,
    purchaseConversion:
      amountTotalCents !== null
        ? {
            sessionId,
            value: amountTotalCents / 100,
            currency: purchaseCurrency,
          }
        : null,
  });
}