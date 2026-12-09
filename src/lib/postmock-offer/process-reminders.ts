import { isPostmockOfferEmailSuppressed } from "./email-suppression";
import { sendPostmockOfferReminderEmail } from "./email";
import { postmockOfferReminderEligible } from "./reminder-eligibility";
import {
  rollbackPostmockOfferReminderAfterFailedSend,
  tryClaimPostmockOfferReminderSend,
} from "./reminder-claim";
import {
  claimPostmockOfferReminderFromQueue,
  listPostmockOfferReminderDueTokens,
  postmockOfferReminderDueScore,
  schedulePostmockOfferReminder,
} from "./reminder-queue";
import { postmockOfferIsValid, readPostmockOffer } from "./store";

export type ProcessPostmockOfferRemindersResult = {
  scanned: number;
  sent: number;
  skipped: number;
  errors: number;
};

export async function processPostmockOfferReminders(
  now = Date.now(),
): Promise<ProcessPostmockOfferRemindersResult> {
  const tokens = await listPostmockOfferReminderDueTokens(now);
  let sent = 0;
  let skipped = 0;
  let errors = 0;

  for (const token of tokens) {
    const record = await readPostmockOffer(token);
    if (!record) {
      await claimPostmockOfferReminderFromQueue(token);
      skipped += 1;
      continue;
    }

    if (!postmockOfferReminderEligible(record, now)) {
      await claimPostmockOfferReminderFromQueue(token);
      skipped += 1;
      continue;
    }

    const email = record.offerEmail!;
    if (await isPostmockOfferEmailSuppressed(email)) {
      await claimPostmockOfferReminderFromQueue(token);
      skipped += 1;
      continue;
    }

    const claimed = await tryClaimPostmockOfferReminderSend(token);
    if (!claimed) {
      skipped += 1;
      continue;
    }

    const refreshed = await readPostmockOffer(token);
    if (!refreshed || !postmockOfferIsValid(refreshed, now)) {
      skipped += 1;
      continue;
    }

    const mailed = await sendPostmockOfferReminderEmail({ email, offer: refreshed });
    if (!mailed) {
      errors += 1;
      await rollbackPostmockOfferReminderAfterFailedSend(token);
      if (postmockOfferReminderEligible(refreshed, now)) {
        await schedulePostmockOfferReminder(
          token,
          postmockOfferReminderDueScore(refreshed.expiresAt),
        );
      }
      continue;
    }

    sent += 1;
  }

  return { scanned: tokens.length, sent, skipped, errors };
}