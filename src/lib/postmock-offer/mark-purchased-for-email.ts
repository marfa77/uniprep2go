import { normalizeBuyerEmail } from "@/lib/buyer/normalize-email";
import { listPostmockOfferTokensForEmail } from "./email-index";
import { unschedulePostmockOfferReminder } from "./reminder-queue";
import { markPostmockOfferUsed, readPostmockOffer } from "./store";

export async function markPostmockOffersPurchasedForEmailExam(input: {
  email: string;
  examSlug: string;
}): Promise<number> {
  const email = normalizeBuyerEmail(input.email);
  const examSlug = input.examSlug.trim();
  if (!email || !examSlug) return 0;

  const tokens = await listPostmockOfferTokensForEmail(email);
  let marked = 0;
  for (const token of tokens) {
    const record = await readPostmockOffer(token);
    if (!record || record.examSlug !== examSlug || record.usedAt) continue;
    const ok = await markPostmockOfferUsed(token);
    if (ok) {
      await unschedulePostmockOfferReminder(token);
      marked += 1;
    }
  }
  return marked;
}