import { issueStripeDownloadToken, stripeDownloadUrl } from "./download-token";
import { stripePublicSiteUrl } from "./config";
import { stripeCatalogLicenseKey } from "./fulfillment-store";

type DeckEmailInput = {
  email: string;
  deckSlug: string;
  sessionId: string;
  productTitle: string;
};

/**
 * UniPrep2Go has no transactional email provider in production env today (no Resend/SMTP).
 * Buyers should use /checkout/complete?session_id=… as the durable proof-of-access URL.
 * If RESEND_API_KEY is added later, these helpers will send mail.
 */

function orderPageUrl(sessionId: string, site: string): string {
  return `${site}/checkout/complete?session_id=${encodeURIComponent(sessionId)}`;
}

async function sendHtmlEmail(input: { to: string; subject: string; html: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.STRIPE_PURCHASE_EMAIL_FROM?.trim() || "UniPrep2Go <orders@uniprep2go.study>";
  if (!apiKey) {
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject: input.subject,
        html: input.html,
      }),
    });
    return res.ok;
  } catch (error) {
    console.error("[stripe] purchase email failed", error);
    return false;
  }
}

/** Single-deck Stripe purchase — short-lived file download + durable order page. */
export async function sendStripeDeckPurchaseEmail(input: DeckEmailInput): Promise<void> {
  const site = stripePublicSiteUrl();
  const completePage = orderPageUrl(input.sessionId, site);
  const deckPage = `${site}/decks/${input.deckSlug}`;

  const token = await issueStripeDownloadToken({
    sessionId: input.sessionId,
    deckSlug: input.deckSlug,
    email: input.email,
  });
  const downloadLink = token ? stripeDownloadUrl(token, site) : completePage;

  const html = `
    <p>Thanks for your purchase of <strong>${input.productTitle}</strong> on UniPrep2Go.</p>
    <p><strong>Your order page</strong> (save this link): <a href="${completePage}">${completePage}</a></p>
    <p><a href="${downloadLink}">Download your file now</a>${token ? " (link expires in 15 minutes)" : ""}.</p>
    <p>Product page: <a href="${deckPage}">${deckPage}</a></p>
    <p>— UniPrep2Go</p>
  `;

  const sent = await sendHtmlEmail({
    to: input.email,
    subject: `Your ${input.productTitle} download`,
    html,
  });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] deck purchase email skipped — use order page", completePage);
  }
}

/** Catalog purchase — cookie unlock via order page; optional catalog key for paste-on-deck flow. */
export async function sendStripeCatalogPurchaseEmail(input: {
  email: string;
  sessionId: string;
  deckSlug?: string | null;
}): Promise<void> {
  const site = stripePublicSiteUrl();
  const completePage = orderPageUrl(input.sessionId, site);
  const licenseKey = stripeCatalogLicenseKey(input.sessionId);
  const deckLine = input.deckSlug
    ? `<p>Download a deck on its page with the catalog key below: <a href="${site}/decks/${input.deckSlug}">${site}/decks/${input.deckSlug}</a></p>`
    : `<p>Open any Anki deck or PDF page on UniPrep2Go and paste the catalog key below.</p>`;

  const html = `
    <p>Your UniPrep2Go catalog purchase unlocks every Anki deck and PDF on the site.</p>
    <p><strong>Order page</strong> (opens downloads on this browser): <a href="${completePage}">${completePage}</a></p>
  ${deckLine}
    <p><strong>Catalog key</strong> (paste on a deck page if you are on another device): <code>${licenseKey}</code></p>
    <p>— UniPrep2Go</p>
  `;

  const sent = await sendHtmlEmail({
    to: input.email,
    subject: "Your UniPrep2Go catalog purchase",
    html,
  });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] catalog email skipped — order page", completePage, "key", licenseKey);
  }
}

export async function sendStripeMockPassEmail(input: { email: string; sessionId: string }): Promise<void> {
  const site = stripePublicSiteUrl();
  const completePage = orderPageUrl(input.sessionId, site);
  const mocksUrl = `${site}/mock-exams`;

  const html = `
    <p>Your UniPrep2Go Mock Pass is active — unlimited full mocks on any live exam.</p>
    <p><strong>Order page</strong> (unlock this browser): <a href="${completePage}">${completePage}</a></p>
    <p><a href="${mocksUrl}">Open mock exams</a></p>
    <p>— UniPrep2Go</p>
  `;

  const sent = await sendHtmlEmail({
    to: input.email,
    subject: "Your UniPrep2Go Mock Pass is ready",
    html,
  });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] mock pass email skipped — use order page", completePage);
  }
}