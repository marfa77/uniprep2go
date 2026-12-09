import { sendTransactionalHtmlEmail } from "@/lib/stripe/transactional-email";
import { stripePublicSiteUrl } from "@/lib/stripe/config";
import type { PostmockOfferRecord } from "./store";
import {
  POSTMOCK_OFFER_DISCOUNTED_PRICE_USD,
  POSTMOCK_OFFER_LIST_PRICE_USD,
  POSTMOCK_OFFER_DURATION_HOURS,
} from "./constants";
import { POSTMOCK_OFFER_COPY } from "./copy";
import { createPostmockOfferUnsubscribeToken } from "./unsub-token";

export function postmockOfferReclaimUrl(token: string, origin?: string): string {
  const base = (origin ?? stripePublicSiteUrl()).replace(/\/$/, "");
  return `${base}/offer/exam-pass/${encodeURIComponent(token)}`;
}

function postmockOfferUnsubscribeUrl(email: string, origin?: string): string | null {
  const token = createPostmockOfferUnsubscribeToken(email);
  if (!token) return null;
  const base = (origin ?? stripePublicSiteUrl()).replace(/\/$/, "");
  return `${base}/api/postmock-offer/unsubscribe?t=${encodeURIComponent(token)}`;
}

function offerEmailFooter(email: string, origin?: string): string {
  const unsub = postmockOfferUnsubscribeUrl(email, origin);
  if (!unsub) return "<p>If you did not request this email, you can ignore it.</p>";
  return `<p>If you did not request this email, you can ignore it. <a href="${unsub}">Stop these emails</a>.</p>`;
}

function formatOfferExpiry(expiresAt: string): string {
  return new Date(expiresAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
}

export async function sendPostmockOfferEmail(input: {
  email: string;
  offer: PostmockOfferRecord;
  origin?: string;
}): Promise<boolean> {
  const link = postmockOfferReclaimUrl(input.offer.token, input.origin);
  const expires = formatOfferExpiry(input.offer.expiresAt);
  const html = `
    <p><strong>${input.offer.heading}</strong></p>
    <p>${input.offer.body}</p>
    <p>${POSTMOCK_OFFER_COPY.exclusivityNote}</p>
    <p><strong>$${POSTMOCK_OFFER_DISCOUNTED_PRICE_USD} lifetime</strong> (was $${POSTMOCK_OFFER_LIST_PRICE_USD}). Offer ends <strong>${expires} UTC</strong>.</p>
    <p><a href="${link}">Open your ${POSTMOCK_OFFER_DURATION_HOURS}-hour offer</a></p>
    ${offerEmailFooter(input.email, input.origin)}
  `;
  return sendTransactionalHtmlEmail({
    to: input.email,
    subject: POSTMOCK_OFFER_COPY.emailSubject,
    html,
  });
}

export async function sendPostmockOfferReminderEmail(input: {
  email: string;
  offer: PostmockOfferRecord;
  origin?: string;
}): Promise<boolean> {
  const link = postmockOfferReclaimUrl(input.offer.token, input.origin);
  const expires = formatOfferExpiry(input.offer.expiresAt);
  const html = `
    <p><strong>Your exclusive Exam Pass offer ends soon.</strong></p>
    <p>${POSTMOCK_OFFER_COPY.exclusivityNote}</p>
    <p><strong>$${POSTMOCK_OFFER_DISCOUNTED_PRICE_USD} lifetime</strong> (was $${POSTMOCK_OFFER_LIST_PRICE_USD}) — valid for the next ${POSTMOCK_OFFER_DURATION_HOURS} hours from when you finished the mock. This reminder is because you asked us to email the offer; it ends <strong>${expires} UTC</strong>.</p>
    <p><a href="${link}">Complete checkout before this offer expires</a></p>
    ${offerEmailFooter(input.email, input.origin)}
  `;
  return sendTransactionalHtmlEmail({
    to: input.email,
    subject: POSTMOCK_OFFER_COPY.reminderEmailSubject,
    html,
  });
}