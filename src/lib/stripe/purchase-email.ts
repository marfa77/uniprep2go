import { stripeDownloadUrl, issueStripeDownloadToken } from "./download-token";
import { stripePublicSiteUrl } from "./config";

type DeckEmailInput = {
  email: string;
  deckSlug: string;
  sessionId: string;
  productTitle: string;
};

/** Sends purchase email when RESEND_API_KEY is set; otherwise logs in dev. */
export async function sendStripeDeckPurchaseEmail(input: DeckEmailInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.STRIPE_PURCHASE_EMAIL_FROM?.trim() || "UniPrep2Go <orders@uniprep2go.study>";
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[stripe] purchase email skipped (no RESEND_API_KEY)", input.email, input.deckSlug);
    }
    return;
  }

  const site = stripePublicSiteUrl();
  const token = await issueStripeDownloadToken({
    sessionId: input.sessionId,
    deckSlug: input.deckSlug,
    email: input.email,
  });
  if (!token) return;

  const downloadLink = stripeDownloadUrl(token, site);
  const deckPage = `${site}/decks/${input.deckSlug}`;
  const completePage = `${site}/checkout/complete?session_id=${encodeURIComponent(input.sessionId)}`;

  const html = `
    <p>Thanks for your purchase of <strong>${input.productTitle}</strong> on UniPrep2Go.</p>
    <p><a href="${downloadLink}">Download your file</a> (link expires in 15 minutes).</p>
    <p>Need another copy? Open <a href="${completePage}">your order page</a> or return to <a href="${deckPage}">the deck page</a> and use Download again.</p>
    <p>— UniPrep2Go</p>
  `;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.email],
        subject: `Your ${input.productTitle} download`,
        html,
      }),
    });
  } catch (error) {
    console.error("[stripe] resend failed", error);
  }
}

export async function sendStripeMockPassEmail(input: { email: string; sessionId: string }): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.STRIPE_PURCHASE_EMAIL_FROM?.trim() || "UniPrep2Go <orders@uniprep2go.study>";
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[stripe] mock pass email skipped (no RESEND_API_KEY)", input.email);
    }
    return;
  }

  const site = stripePublicSiteUrl();
  const mocksUrl = `${site}/mock-exams`;
  const completePage = `${site}/checkout/complete?session_id=${encodeURIComponent(input.sessionId)}`;

  const html = `
    <p>Your UniPrep2Go Mock Pass is active — unlimited full mocks on any live exam.</p>
    <p><a href="${mocksUrl}">Open mock exams</a></p>
    <p>If you are not signed in on that browser yet, open <a href="${completePage}">your order page</a> once to unlock this device.</p>
    <p>— UniPrep2Go</p>
  `;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.email],
        subject: "Your UniPrep2Go Mock Pass is ready",
        html,
      }),
    });
  } catch (error) {
    console.error("[stripe] resend mock pass failed", error);
  }
}