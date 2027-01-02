import type Stripe from "stripe";
import type { StripeCheckoutKind } from "./stripe/config";
import type { FunnelEvent } from "./analytics";
import type { CheckoutClickObservation } from "./checkout-click-count-store";
import type { AvailableDeck, CatalogAvailableDeck } from "./decks";
import { formatDeckPriceLabel } from "./checkout-pricing";
import type { MockStartObservation } from "./mock-exams/mock-start-count-store";
import {
  formatMockStartOrdinal,
  mockSessionModeLabel,
  parseMockSessionModeFromSource,
} from "./mock-exams/session-mode";
import { resolveExamSkuFromMockSlug } from "./exam-sku";
import { EXAM_PASS_PRICE_USD } from "./mock-exams/exam-pass-buyer";
import type { MockExamConfig } from "./mock-exams/types";
import { getRedisClient } from "./redis";
import { sendTelegramMessage } from "./telegram-client";

/** Many mocks reserve a deck slug before the deck exists; say so instead of implying it is on sale. */
function linkedDeckLine(event: FunnelEvent, mock?: MockExamConfig) {
  const noDeck = mock ? resolveExamSkuFromMockSlug(mock.slug)?.hasDeck === false : false;
  return noDeck
    ? "Linked deck: none on sale (mock-only Exam Pass)"
    : `Linked deck: ${mock?.linkedDeckSlug ?? event.deckSlug}`;
}

const NOTIFY_CHAT_ID_KEY = "telegram:notifyChatId";

type GlobalWithNotifyChatId = typeof globalThis & {
  __uniprep2goTelegramNotifyChatId?: string;
};

function getMemoryNotifyChatId() {
  return (globalThis as GlobalWithNotifyChatId).__uniprep2goTelegramNotifyChatId;
}

function setMemoryNotifyChatId(chatId: string) {
  (globalThis as GlobalWithNotifyChatId).__uniprep2goTelegramNotifyChatId = chatId;
}

export async function rememberTelegramNotifyChatId(chatId: string | number) {
  const normalized = String(chatId);
  setMemoryNotifyChatId(normalized);

  const client = getRedisClient();

  if (!client) {
    return;
  }

  try {
    await client.set(NOTIFY_CHAT_ID_KEY, normalized);
  } catch (error) {
    console.error("[telegram_notify] failed to persist chat id", error);
  }
}

export async function getTelegramNotifyChatId() {
  const configured = process.env.TELEGRAM_CHAT_ID?.trim();

  if (configured) {
    return configured;
  }

  const client = getRedisClient();

  if (client) {
    try {
      const stored = await client.get<string>(NOTIFY_CHAT_ID_KEY);

      if (stored) {
        return stored;
      }
    } catch (error) {
      console.error("[telegram_notify] failed to read chat id", error);
    }
  }

  return getMemoryNotifyChatId();
}

export function toCheckoutClickMessage(
  event: FunnelEvent,
  deck?: AvailableDeck | CatalogAvailableDeck,
  observation?: CheckoutClickObservation | null,
) {
  const provider = deck?.checkoutProvider ?? "Checkout";
  const title = deck?.title ?? event.deckSlug;
  const price =
    deck && "price" in deck && deck.price
      ? formatDeckPriceLabel(deck as AvailableDeck)
      : "n/a";
  const checkoutUrl = deck?.checkoutUrl ?? "n/a";

  const lines = [
    "UniPrep2Go checkout click",
    "",
    `Deck: ${title}`,
    `Slug: ${event.deckSlug}`,
    `Provider: ${provider}`,
    `Price: ${price}`,
  ];

  if (observation && observation.n >= 1) {
    const sinceDay = observation.since.slice(0, 10);
    lines.push(
      `Click #: ${formatMockStartOrdinal(observation.n)} for this deck (since ${sinceDay})`,
    );
  }

  lines.push(
    `Source: ${event.source ?? "unknown"}`,
    `Path: ${event.path ?? "n/a"}`,
    `Destination: ${event.destinationUrl ?? checkoutUrl}`,
    `Country: ${event.country ?? "n/a"}`,
    `Region: ${event.region ?? "n/a"}`,
    `City: ${event.city ?? "n/a"}`,
    `Browser language: ${event.browserLanguage ?? event.acceptLanguage ?? "n/a"}`,
    `Referrer: ${event.referrer ?? "direct"}`,
    `Checkout: ${checkoutUrl}`,
    `Time: ${event.occurredAt}`,
  );

  return lines.join("\n");
}

export function toMockStartedMessage(
  event: FunnelEvent,
  mock?: MockExamConfig,
  observation?: MockStartObservation | null,
) {
  const mockTitle = mock?.title ?? event.source?.replace(/^mock:/, "") ?? "unknown mock";
  const mockSlug = mock?.slug ?? event.source?.match(/^mock:([^:]+)/)?.[1] ?? "unknown";
  const mode = parseMockSessionModeFromSource(event.source);
  const modeLabel = mode ? mockSessionModeLabel(mode) : "unknown";

  const lines = [
    `UniPrep2Go mock started · ${modeLabel}`,
    "",
    `Mock: ${mockTitle}`,
    `Mock slug: ${mockSlug}`,
    `Mode: ${modeLabel}`,
    `Access: ${mockStartAccessLabel(event.source)}`,
    linkedDeckLine(event, mock),
  ];

  if (observation && observation.n >= 1) {
    const sinceDay = observation.since.slice(0, 10);
    lines.push(
      `Start #: ${formatMockStartOrdinal(observation.n)} for this mock (since ${sinceDay})`,
    );
  }

  lines.push(
    `Source: ${event.source ?? "unknown"}`,
    `Path: ${event.path ?? "n/a"}`,
    `Country: ${event.country ?? "n/a"}`,
    `Region: ${event.region ?? "n/a"}`,
    `City: ${event.city ?? "n/a"}`,
    `Browser language: ${event.browserLanguage ?? event.acceptLanguage ?? "n/a"}`,
    `Screen: ${event.screen ?? "n/a"}`,
    `Referrer: ${event.referrer ?? "direct"}`,
    `IP: ${event.clientIp ?? "n/a"}`,
    `User agent: ${event.userAgent ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  );

  return lines.join("\n");
}

export async function notifyCheckoutClick(
  event: FunnelEvent,
  deck?: AvailableDeck | CatalogAvailableDeck,
  observation?: CheckoutClickObservation | null,
) {
  const chatId = await getTelegramNotifyChatId();

  if (!chatId) {
    console.warn("[telegram_notify] no chat id configured; send /stats once or set TELEGRAM_CHAT_ID");
    return false;
  }

  return sendTelegramMessage(chatId, toCheckoutClickMessage(event, deck, observation));
}

export async function notifyMockStarted(
  event: FunnelEvent,
  mock?: MockExamConfig,
  observation?: MockStartObservation | null,
) {
  const chatId = await getTelegramNotifyChatId();

  if (!chatId) {
    console.warn("[telegram_notify] no chat id configured; send /stats once or set TELEGRAM_CHAT_ID");
    return false;
  }

  return sendTelegramMessage(chatId, toMockStartedMessage(event, mock, observation));
}

export function toDeckWaitlistMessage(
  event: FunnelEvent,
  deck?: AvailableDeck | CatalogAvailableDeck | { slug: string; title: string; status?: string },
  email?: string,
) {
  return [
    "UniPrep2Go deck waitlist request",
    "",
    `Deck: ${deck?.title ?? event.deckSlug}`,
    `Slug: ${event.deckSlug}`,
    `Email: ${email ?? "n/a"}`,
    `Status: ${deck && "status" in deck ? deck.status : "planned"}`,
    `Source: ${event.source ?? "unknown"}`,
    `Path: ${event.path ?? "n/a"}`,
    `Country: ${event.country ?? "n/a"}`,
    `Region: ${event.region ?? "n/a"}`,
    `City: ${event.city ?? "n/a"}`,
    `Browser language: ${event.browserLanguage ?? event.acceptLanguage ?? "n/a"}`,
    `Referrer: ${event.referrer ?? "direct"}`,
    `IP: ${event.clientIp ?? "n/a"}`,
    `User agent: ${event.userAgent ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

export function toMockInterestMessage(event: FunnelEvent, mock?: MockExamConfig, email?: string) {
  return [
    "UniPrep2Go mock interest",
    "",
    `Mock: ${mock?.title ?? event.source ?? "unknown"}`,
    `Mock slug: ${mock?.slug ?? "unknown"}`,
    linkedDeckLine(event, mock),
    `Email: ${email ?? "n/a"}`,
    `Source: ${event.source ?? "unknown"}`,
    `Path: ${event.path ?? "n/a"}`,
    `Country: ${event.country ?? "n/a"}`,
    `Region: ${event.region ?? "n/a"}`,
    `City: ${event.city ?? "n/a"}`,
    `Browser language: ${event.browserLanguage ?? event.acceptLanguage ?? "n/a"}`,
    `Referrer: ${event.referrer ?? "direct"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

export async function notifyDeckWaitlistInterest(
  event: FunnelEvent,
  deck?: AvailableDeck | CatalogAvailableDeck | { slug: string; title: string; status?: string },
  email?: string,
) {
  const chatId = await getTelegramNotifyChatId();

  if (!chatId) {
    console.warn("[telegram_notify] no chat id configured; send /stats once or set TELEGRAM_CHAT_ID");
    return false;
  }

  return sendTelegramMessage(chatId, toDeckWaitlistMessage(event, deck, email));
}

export async function notifyMockInterest(event: FunnelEvent, mock?: MockExamConfig, email?: string) {
  const chatId = await getTelegramNotifyChatId();

  if (!chatId) {
    console.warn("[telegram_notify] no chat id configured; send /stats once or set TELEGRAM_CHAT_ID");
    return false;
  }

  return sendTelegramMessage(chatId, toMockInterestMessage(event, mock, email));
}

function mockSlugFromSource(source?: string) {
  // Landing/modal: mock:{slug}:… · result upsell: mock_result:{slug}:…
  return source?.match(/^mock(?:_result)?:([^:]+)/)?.[1];
}

export function mockStartAccessLabel(source?: string) {
  if (!source) return "n/a";
  if (/:start:(exam|learn):free\b/.test(source)) return "free first mock";
  if (/:start:(exam|learn):paid\b/.test(source)) return "Mock Pass attempt";
  return "open (paywall off)";
}

function paywallPlacementLabel(placement: string | undefined) {
  if (placement === "retake") return "results → retake";
  if (placement === "landing") return "mock landing → Start";
  return placement ?? "n/a";
}

/** Start clicked with free diagnostic / Mock Pass exhausted — modal open, not yet Gumroad. */
export function toMockPassPaywallViewMessage(event: FunnelEvent, mock?: MockExamConfig) {
  const placement = event.source?.match(/:paywall:([a-z]+)/)?.[1];
  const reason = event.source?.includes(":exhausted")
    ? "Mock Pass attempts spent"
    : "free diagnostic used";
  return [
    "🧱 UniPrep2Go Mock Pass — Start hit paywall",
    "",
    `Mock: ${mock?.title ?? "n/a"}`,
    `Mock slug: ${mock?.slug ?? mockSlugFromSource(event.source) ?? "n/a"}`,
    `Where: ${paywallPlacementLabel(placement)}`,
    `Why: ${reason}`,
    linkedDeckLine(event, mock),
    `Country: ${event.country ?? "n/a"}`,
    `Region: ${event.region ?? "n/a"}`,
    `City: ${event.city ?? "n/a"}`,
    `Browser language: ${event.browserLanguage ?? event.acceptLanguage ?? "n/a"}`,
    `Referrer: ${event.referrer ?? "direct"}`,
    `Visitor: ${event.visitorId ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

export function toMockPassCheckoutClickMessage(event: FunnelEvent, mock?: MockExamConfig) {
  const placement = event.source?.match(/:pass:checkout:([a-z]+)/)?.[1] ?? "n/a";
  return [
    `💳 UniPrep2Go Exam Pass — pay click ($${EXAM_PASS_PRICE_USD} list)`,
    "",
    `Mock: ${mock?.title ?? "n/a"}`,
    `Mock slug: ${mock?.slug ?? mockSlugFromSource(event.source) ?? "n/a"}`,
    `Paywall: ${paywallPlacementLabel(placement === "n/a" ? undefined : placement)}`,
    linkedDeckLine(event, mock),
    `Destination: ${event.destinationUrl ?? "n/a"}`,
    `Country: ${event.country ?? "n/a"}`,
    `Region: ${event.region ?? "n/a"}`,
    `City: ${event.city ?? "n/a"}`,
    `Browser language: ${event.browserLanguage ?? event.acceptLanguage ?? "n/a"}`,
    `Referrer: ${event.referrer ?? "direct"}`,
    `Visitor: ${event.visitorId ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

export function toMockPassRedeemMessage(event: FunnelEvent, mock?: MockExamConfig) {
  const kind = event.source?.includes(":redeem:new") ? "new key" : "existing key (another device)";
  const left = event.source?.match(/:left:(\d+)/)?.[1] ?? "n/a";
  return [
    "✅ UniPrep2Go Mock Pass unlocked",
    "",
    `Key: ${kind}`,
    `Attempts left: ${left}`,
    `Mock: ${mock?.title ?? "n/a"}`,
    `Mock slug: ${mock?.slug ?? mockSlugFromSource(event.source) ?? "n/a"}`,
    `Country: ${event.country ?? "n/a"}`,
    `Visitor: ${event.visitorId ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

export function toBankPassPaywallViewMessage(event: FunnelEvent, mock?: MockExamConfig) {
  return [
    "🧱 UniPrep2Go Bank Pass — carousel hit the wall",
    "",
    "Where: after the 9 free cards",
    `Mock: ${mock?.title ?? "n/a"}`,
    `Mock slug: ${mock?.slug ?? mockSlugFromSource(event.source) ?? "n/a"}`,
    linkedDeckLine(event, mock),
    `Country: ${event.country ?? "n/a"}`,
    `Region: ${event.region ?? "n/a"}`,
    `City: ${event.city ?? "n/a"}`,
    `Browser language: ${event.browserLanguage ?? event.acceptLanguage ?? "n/a"}`,
    `Referrer: ${event.referrer ?? "direct"}`,
    `Visitor: ${event.visitorId ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

export function toBankPassCheckoutClickMessage(event: FunnelEvent, mock?: MockExamConfig) {
  return [
    "💳 UniPrep2Go Bank Pass — pay click ($19)",
    "",
    `Mock: ${mock?.title ?? "n/a"}`,
    `Mock slug: ${mock?.slug ?? mockSlugFromSource(event.source) ?? "n/a"}`,
    linkedDeckLine(event, mock),
    `Destination: ${event.destinationUrl ?? "n/a"}`,
    `Country: ${event.country ?? "n/a"}`,
    `Visitor: ${event.visitorId ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

export function toBankPassRedeemMessage(event: FunnelEvent, mock?: MockExamConfig) {
  return [
    "✅ UniPrep2Go Bank Pass unlocked",
    "",
    "Carousel: question bank on the site",
    `Mock: ${mock?.title ?? "n/a"}`,
    `Mock slug: ${mock?.slug ?? mockSlugFromSource(event.source) ?? "n/a"}`,
    linkedDeckLine(event, mock),
    `Country: ${event.country ?? "n/a"}`,
    `Visitor: ${event.visitorId ?? "n/a"}`,
    `Time: ${event.occurredAt}`,
  ].join("\n");
}

async function notify(text: string) {
  const chatId = await getTelegramNotifyChatId();
  if (!chatId) {
    console.warn("[telegram_notify] no chat id configured; send /stats once or set TELEGRAM_CHAT_ID");
    return false;
  }
  return sendTelegramMessage(chatId, text);
}

export async function notifyMockPassPaywallView(event: FunnelEvent, mock?: MockExamConfig) {
  return notify(toMockPassPaywallViewMessage(event, mock));
}

export async function notifyMockPassCheckoutClick(event: FunnelEvent, mock?: MockExamConfig) {
  return notify(toMockPassCheckoutClickMessage(event, mock));
}

export async function notifyMockPassRedeem(event: FunnelEvent, mock?: MockExamConfig) {
  return notify(toMockPassRedeemMessage(event, mock));
}

export async function notifyBankPassPaywallView(event: FunnelEvent, mock?: MockExamConfig) {
  return notify(toBankPassPaywallViewMessage(event, mock));
}

export async function notifyBankPassCheckoutClick(event: FunnelEvent, mock?: MockExamConfig) {
  return notify(toBankPassCheckoutClickMessage(event, mock));
}

export async function notifyBankPassRedeem(event: FunnelEvent, mock?: MockExamConfig) {
  return notify(toBankPassRedeemMessage(event, mock));
}

const TELEGRAM_PURCHASE_NOTIFY_TIMEOUT_MS = 4_000;

function formatStripeCheckoutCents(amountCents: number | null | undefined, currency: string | null | undefined) {
  if (amountCents == null || Number.isNaN(amountCents)) return "n/a";
  const code = (currency ?? "usd").toUpperCase();
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: code }).format(amountCents / 100);
  } catch {
    return `${(amountCents / 100).toFixed(2)} ${code}`;
  }
}

export function shortStripeSessionId(sessionId: string) {
  const trimmed = sessionId.trim();
  if (trimmed.length <= 14) return trimmed;
  return `…${trimmed.slice(-10)}`;
}

function stripePurchasePromoLabel(session: Stripe.Checkout.Session): string | null {
  const subtotal = session.amount_subtotal ?? null;
  const discount = session.total_details?.amount_discount ?? 0;
  const paid = session.amount_total ?? 0;
  const fullPromo =
    paid === 0 ||
    (subtotal != null && subtotal > 0 && discount >= subtotal);
  if (fullPromo) return "TEST / $0 promo";
  return null;
}

export function formatLisbonTimestamp(iso?: string) {
  const date = iso ? new Date(iso) : new Date();
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function stripeProductLines(kind: StripeCheckoutKind, deckSlug: string | null): string[] {
  const lines = [`Product kind: ${kind}`];
  if (kind === "deck" || kind === "catalog_key") {
    lines.push(`Deck slug: ${deckSlug ?? "n/a"}`);
  } else if (deckSlug) {
    lines.push(`Deck slug: ${deckSlug}`);
  }
  return lines;
}

export function toStripePurchaseCompletedMessage(
  session: Stripe.Checkout.Session,
  purchase: { kind: StripeCheckoutKind; deckSlug: string | null; fulfilledAt?: string },
) {
  const subtotal = formatStripeCheckoutCents(session.amount_subtotal, session.currency);
  const paid = formatStripeCheckoutCents(session.amount_total, session.currency);
  const promo = stripePurchasePromoLabel(session);

  const lines = [
    "💳 UniPrep2Go · Stripe purchase completed",
    "",
    "Site: UniPrep2Go (uniprep2go.study)",
    ...stripeProductLines(purchase.kind, purchase.deckSlug),
    "",
    `Subtotal: ${subtotal}`,
    `Paid: ${paid}`,
    `Currency: ${(session.currency ?? "usd").toUpperCase()}`,
  ];

  if (promo) {
    lines.push(`Label: ${promo}`);
  }

  lines.push(
    `Session: ${shortStripeSessionId(session.id)}`,
    `Time (Lisbon): ${formatLisbonTimestamp(purchase.fulfilledAt)}`,
  );

  return lines.join("\n");
}

async function sendTelegramMessageWithTimeout(chatId: string | number, text: string) {
  try {
    const result = await Promise.race([
      sendTelegramMessage(chatId, text),
      new Promise<false>((resolve) => {
        setTimeout(() => resolve(false), TELEGRAM_PURCHASE_NOTIFY_TIMEOUT_MS);
      }),
    ]);
    if (result === false) {
      console.warn("[telegram_notify] stripe purchase notify timed out or failed");
    }
    return result;
  } catch (error) {
    console.error("[telegram_notify] stripe purchase notify error", error);
    return false;
  }
}

export function toTeamQuoteMessage(lead: {
  company: string;
  email: string;
  exams: string;
  examSlugs?: string[];
  seats: number;
  country: string;
  message: string;
  preselectedExam?: string;
  referrerPath?: string;
  geoCountry?: string;
  submittedAt: string;
  id: string;
}) {
  return [
    "UniPrep2Go — team quote request",
    "",
    `Company: ${lead.company}`,
    `Work email: ${lead.email}`,
    `Exams: ${lead.exams || "—"}`,
    lead.examSlugs?.length ? `Catalog slugs: ${lead.examSlugs.join(", ")}` : null,
    `Seats: ${lead.seats}`,
    `Country (form): ${lead.country}`,
    lead.preselectedExam ? `Preselected exam: ${lead.preselectedExam}` : null,
    lead.message ? `Message: ${lead.message}` : null,
    `Page: ${lead.referrerPath ?? "/teams"}`,
    `Geo country: ${lead.geoCountry ?? "n/a"}`,
    `Lead id: ${lead.id}`,
    `Time: ${lead.submittedAt}`,
  ]
    .filter((line): line is string => Boolean(line))
    .join("\n");
}

export async function notifyTeamQuote(lead: Parameters<typeof toTeamQuoteMessage>[0]) {
  const chatId = await getTelegramNotifyChatId();
  if (!chatId) {
    console.warn("[telegram_notify] no chat id configured; send /stats once or set TELEGRAM_CHAT_ID");
    return false;
  }
  return sendTelegramMessage(chatId, toTeamQuoteMessage(lead));
}

export async function notifyStripePurchaseCompleted(
  session: Stripe.Checkout.Session,
  purchase: { kind: StripeCheckoutKind; deckSlug: string | null; fulfilledAt?: string },
) {
  const chatId = await getTelegramNotifyChatId();
  if (!chatId) {
    console.warn("[telegram_notify] no chat id configured; send /stats once or set TELEGRAM_CHAT_ID");
    return false;
  }
  return sendTelegramMessageWithTimeout(chatId, toStripePurchaseCompletedMessage(session, purchase));
}
