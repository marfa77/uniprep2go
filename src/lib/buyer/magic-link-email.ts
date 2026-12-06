import { sendTransactionalHtmlEmail } from "@/lib/stripe/transactional-email";
import { stripePublicSiteUrl } from "@/lib/stripe/config";
import { buyerMagicLinkUrl } from "./magic-link-token";

export async function sendBuyerMagicLinkEmail(input: {
  email: string;
  token: string;
}): Promise<boolean> {
  const site = stripePublicSiteUrl().replace(/\/$/, "");
  const link = buyerMagicLinkUrl(input.token, site);
  const html = `
    <p>Sign in to your UniPrep2Go purchases with this one-time link (expires in 15 minutes):</p>
    <p><a href="${link}">${link}</a></p>
    <p>If you did not request this email, you can ignore it.</p>
    <p>Lost your activation key? After signing in, open <a href="${site}/account">${site}/account</a> to see every purchase on this email.</p>
  `;
  return sendTransactionalHtmlEmail({
    to: input.email,
    subject: "Your UniPrep2Go sign-in link",
    html,
  });
}