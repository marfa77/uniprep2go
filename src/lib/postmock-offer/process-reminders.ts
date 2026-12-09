import { isPostmockOfferEmailSuppressed } from "./email-suppression";
import { sendPostmockOfferReminderEmail } from "./email";
import { postmockOfferReminderEligible } from "./reminder-eligibility";
import { listPostmockOfferReminderDueTokens, unschedulePostmockOfferReminder } from "./reminder-queue";
import {
  markPostmockOfferReminded,
  postmockOfferIsValid,
  readPostmockOffer,
} from "./store";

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
      await unschedulePostmockOfferReminder(token);
      skipped += 1;
      continue;
    }

    if (!postmockOfferReminderEligible(record, now)) {
      if (!postmockOfferIsValid(record, now) || record.remindedAt) {
        await unschedulePostmockOfferReminder(token);
      }
      skipped += 1;
      continue;
    }

    const email = record.offerEmail!;
    if (await isPostmockOfferEmailSuppressed(email)) {
      await unschedulePostmockOfferReminder(token);
      skipped += 1;
      continue;
    }

    const mailed = await sendPostmockOfferReminderEmail({ email, offer: record });
    if (!mailed) {
      errors += 1;
      continue;
    }

    const marked = await markPostmockOfferReminded(record.token);
    if (marked) {
      await unschedulePostmockOfferReminder(token);
      sent += 1;
    } else {
      skipped += 1;
    }
  }

  return { scanned: tokens.length, sent, skipped, errors };
}