import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildPostmockOfferRecord,
  markPostmockOfferEmailSent,
  resetPostmockOfferMemoryForTests,
  writePostmockOffer,
} from "./store";
import { resetPostmockOfferReminderMemoryForTests } from "./reminder-queue";
import { resetPostmockOfferReminderClaimMemoryForTests } from "./reminder-claim";
import { resetPostmockOfferEmailIndexMemoryForTests } from "./email-index";
import { resetPostmockOfferSuppressionMemoryForTests, suppressPostmockOfferEmailsForAddress } from "./email-suppression";
import { postmockOfferReminderEligible } from "./reminder-eligibility";
import { processPostmockOfferReminders } from "./process-reminders";
import { POSTMOCK_OFFER_REMINDER_LEAD_MS } from "./constants";

vi.mock("./email", () => ({
  sendPostmockOfferReminderEmail: vi.fn(async () => true),
}));

import { sendPostmockOfferReminderEmail } from "./email";

function resetAllPostmockOfferTestState() {
  resetPostmockOfferMemoryForTests();
  resetPostmockOfferReminderMemoryForTests();
  resetPostmockOfferReminderClaimMemoryForTests();
  resetPostmockOfferEmailIndexMemoryForTests();
  resetPostmockOfferSuppressionMemoryForTests();
}

describe("postmock offer reminder eligibility", () => {
  it("is eligible inside the final 4 hours with email saved", () => {
    const created = new Date("2026-12-09T12:00:00.000Z");
    const record = buildPostmockOfferRecord({
      visitorId: "v",
      attemptSeed: "s",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "h",
      body: "b",
      hasDeck: true,
      now: created,
    });
    record.offerEmail = "buyer@example.com";
    const now = Date.parse(record.expiresAt) - POSTMOCK_OFFER_REMINDER_LEAD_MS + 60_000;
    expect(postmockOfferReminderEligible(record, now)).toBe(true);
  });

  it("is not eligible before the final 4 hours", () => {
    const created = new Date("2026-12-09T12:00:00.000Z");
    const record = buildPostmockOfferRecord({
      visitorId: "v",
      attemptSeed: "s",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "h",
      body: "b",
      hasDeck: true,
      now: created,
    });
    record.offerEmail = "buyer@example.com";
    const tooEarly = Date.parse(record.expiresAt) - POSTMOCK_OFFER_REMINDER_LEAD_MS - 60_000;
    expect(postmockOfferReminderEligible(record, tooEarly)).toBe(false);
  });
});

describe("processPostmockOfferReminders", () => {
  afterEach(() => {
    resetAllPostmockOfferTestState();
    vi.mocked(sendPostmockOfferReminderEmail).mockClear();
  });

  it("sends once and sets remindedAt", async () => {
    const created = new Date("2026-12-09T12:00:00.000Z");
    const record = buildPostmockOfferRecord({
      visitorId: "v",
      attemptSeed: "s",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "h",
      body: "b",
      hasDeck: true,
      now: created,
    });
    await writePostmockOffer(record);
    await markPostmockOfferEmailSent(record.token, "buyer@example.com");

    const now = Date.parse(record.expiresAt) - 2 * 60 * 60 * 1000;
    const first = await processPostmockOfferReminders(now);
    expect(first.sent).toBe(1);
    expect(sendPostmockOfferReminderEmail).toHaveBeenCalledTimes(1);

    const second = await processPostmockOfferReminders(now);
    expect(second.sent).toBe(0);
    expect(sendPostmockOfferReminderEmail).toHaveBeenCalledTimes(1);
  });

  it("sends at most once when two cron runs overlap", async () => {
    const created = new Date("2026-12-09T12:00:00.000Z");
    const record = buildPostmockOfferRecord({
      visitorId: "v",
      attemptSeed: "s",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "h",
      body: "b",
      hasDeck: true,
      now: created,
    });
    await writePostmockOffer(record);
    await markPostmockOfferEmailSent(record.token, "buyer@example.com");

    const now = Date.parse(record.expiresAt) - 2 * 60 * 60 * 1000;
    const [a, b] = await Promise.all([
      processPostmockOfferReminders(now),
      processPostmockOfferReminders(now),
    ]);
    expect(a.sent + b.sent).toBe(1);
    expect(sendPostmockOfferReminderEmail).toHaveBeenCalledTimes(1);
  });

  it("skips suppressed addresses", async () => {
    const created = new Date("2026-12-09T12:00:00.000Z");
    const record = buildPostmockOfferRecord({
      visitorId: "v",
      attemptSeed: "s",
      examSlug: "cfa-level-1-readiness-check",
      deckSlug: "cfa-level-1-anki-deck",
      heading: "h",
      body: "b",
      hasDeck: true,
      now: created,
    });
    await writePostmockOffer(record);
    await markPostmockOfferEmailSent(record.token, "buyer@example.com");
    await suppressPostmockOfferEmailsForAddress("buyer@example.com");

    const now = Date.parse(record.expiresAt) - 2 * 60 * 60 * 1000;
    const result = await processPostmockOfferReminders(now);
    expect(result.sent).toBe(0);
    expect(sendPostmockOfferReminderEmail).not.toHaveBeenCalled();
  });
});