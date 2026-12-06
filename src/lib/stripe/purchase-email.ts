import { stripeDownloadUrl } from "./download-token";
import { stripePublicSiteUrl } from "./config";

function orderPageUrl(sessionId: string, origin: string | null | undefined): string {
  const site = (origin?.trim() || stripePublicSiteUrl()).replace(/\/$/, "");
  return `${site}/checkout/complete?session_id=${encodeURIComponent(sessionId)}`;
}

async function sendHtmlEmail(input: { to: string; subject: string; html: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.STRIPE_PURCHASE_EMAIL_FROM?.trim() || "UniPrep2Go <orders@uniprep2go.study>";
  if (!apiKey) return false;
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

export async function sendStripeDeckPurchaseEmail(input: {
  email: string;
  deckSlug: string;
  sessionId: string;
  productTitle: string;
  checkoutOrigin?: string | null;
  downloadToken?: string | null;
}): Promise<void> {
  const site = (input.checkoutOrigin?.trim() || stripePublicSiteUrl()).replace(/\/$/, "");
  const completePage = orderPageUrl(input.sessionId, site);
  const deckPage = `${site}/decks/${input.deckSlug}`;
  const downloadLink = input.downloadToken ? stripeDownloadUrl(input.downloadToken, site) : completePage;

  const html = `
    <p>Thanks for your purchase of <strong>${input.productTitle}</strong> on UniPrep2Go.</p>
    <p><strong>Your order page</strong>: <a href="${completePage}">${completePage}</a></p>
    <p><a href="${downloadLink}">Download your file</a>${input.downloadToken ? " (expires in 15 minutes — use the order page for a fresh link)" : ""}.</p>
    <p>Product: <a href="${deckPage}">${deckPage}</a></p>
  `;

  const sent = await sendHtmlEmail({
    to: input.email,
    subject: `Your ${input.productTitle} download`,
    html,
  });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] deck email skipped — order page", completePage);
  }
}

export async function sendStripeCatalogPurchaseEmail(input: {
  email: string;
  sessionId: string;
  deckSlug?: string | null;
  checkoutOrigin?: string | null;
  activationKey: string;
}): Promise<void> {
  const site = (input.checkoutOrigin?.trim() || stripePublicSiteUrl()).replace(/\/$/, "");
  const completePage = orderPageUrl(input.sessionId, site);
  const deckLine = input.deckSlug
    ? `<p>Deck page: <a href="${site}/decks/${input.deckSlug}">${site}/decks/${input.deckSlug}</a></p>`
    : "";

  const html = `
    <p>Your UniPrep2Go catalog purchase unlocks every Anki deck and PDF on the site.</p>
    <p><strong>Order page</strong>: <a href="${completePage}">${completePage}</a></p>
    ${deckLine}
    <p><strong>Catalog activation key</strong> (paste on any deck page): <code>${input.activationKey}</code></p>
  `;

  const sent = await sendHtmlEmail({ to: input.email, subject: "Your UniPrep2Go catalog purchase", html });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] catalog email skipped", completePage, input.activationKey);
  }
}

export async function sendStripeBankPassEmail(input: {
  email: string;
  sessionId: string;
  checkoutOrigin?: string | null;
  activationKey: string;
}): Promise<void> {
  const site = (input.checkoutOrigin?.trim() || stripePublicSiteUrl()).replace(/\/$/, "");
  const completePage = orderPageUrl(input.sessionId, site);

  const html = `
    <p>Your UniPrep2Go Bank Pass unlocks the question-bank carousel on every live mock.</p>
    <p><strong>Order page</strong>: <a href="${completePage}">${completePage}</a></p>
    <p><strong>Activation key</strong> (paste on any mock carousel paywall): <code>${input.activationKey}</code></p>
  `;

  const sent = await sendHtmlEmail({ to: input.email, subject: "Your UniPrep2Go Bank Pass is ready", html });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] bank pass email skipped", completePage, input.activationKey);
  }
}

export async function sendStripeExamPassEmail(input: {
  email: string;
  sessionId: string;
  checkoutOrigin?: string | null;
  activationKey: string;
  productTitle: string;
  deckSlug: string | null;
  examSlug: string;
  telegramStudyUrl?: string | null;
}): Promise<void> {
  const site = (input.checkoutOrigin?.trim() || stripePublicSiteUrl()).replace(/\/$/, "");
  const completePage = orderPageUrl(input.sessionId, site);
  const deckLine = input.deckSlug
    ? `<p>Your Anki deck download is on the order page. Deck: <a href="${site}/decks/${input.deckSlug}">${site}/decks/${input.deckSlug}</a></p>`
    : "<p>This exam pass unlocks mocks and on-site question flips only — no Anki deck is included.</p>";
  const telegramLine = input.telegramStudyUrl
    ? `<p><a href="${input.telegramStudyUrl}">Study in Telegram</a> — link this Exam Pass to @uniprep2go_bot (expires in about 7 days, one use).</p>`
    : "";

  const html = `
    <p>Your <strong>${input.productTitle}</strong> is active on UniPrep2Go.</p>
    <p><strong>Order page</strong>: <a href="${completePage}">${completePage}</a></p>
    <p><strong>Activation key</strong> (paste on the mock paywall, question-bank carousel, or in @uniprep2go_bot): <code>${input.activationKey}</code></p>
    ${deckLine}
    ${telegramLine}
  `;

  const sent = await sendHtmlEmail({
    to: input.email,
    subject: `Your ${input.productTitle} is ready`,
    html,
  });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] exam pass email skipped", completePage, input.activationKey);
  }
}

export async function sendStripeMockPassEmail(input: {
  email: string;
  sessionId: string;
  checkoutOrigin?: string | null;
  activationKey: string;
}): Promise<void> {
  const site = (input.checkoutOrigin?.trim() || stripePublicSiteUrl()).replace(/\/$/, "");
  const completePage = orderPageUrl(input.sessionId, site);
  const mocksUrl = `${site}/mock-exams`;

  const html = `
    <p>Your UniPrep2Go Mock Pass is active — unlimited full mocks on any live exam.</p>
    <p><strong>Order page</strong>: <a href="${completePage}">${completePage}</a></p>
    <p><strong>Activation key</strong> (paste on any mock paywall): <code>${input.activationKey}</code></p>
    <p><a href="${mocksUrl}">Open mock exams</a></p>
  `;

  const sent = await sendHtmlEmail({ to: input.email, subject: "Your UniPrep2Go Mock Pass is ready", html });
  if (!sent && process.env.NODE_ENV !== "production") {
    console.info("[stripe] mock pass email skipped", completePage, input.activationKey);
  }
}