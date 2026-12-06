import { hashExamPassKey } from "@/lib/exam-pass-store";
import { deckSlugForExamSlugInBot, isDeckLoadedInStudyBot } from "@/lib/study/deck-manifest";
import {
  createTelegramStartTokenValue,
  storeTelegramStartToken,
  telegramStudyStartUrl,
} from "@/lib/study/telegram-start-token";

/** Create a one-time deep link when the buyer can study this exam in Telegram. */
export async function issueTelegramStudyStartLink(input: {
  examSlug: string;
  deckSlug: string | null;
  activationKey: string;
  saleId: string | null;
}): Promise<string | null> {
  const deckSlug = input.deckSlug ?? deckSlugForExamSlugInBot(input.examSlug);
  if (!isDeckLoadedInStudyBot(deckSlug)) return null;

  const token = createTelegramStartTokenValue();
  await storeTelegramStartToken(token, {
    examSlug: input.examSlug,
    licenseHash: hashExamPassKey(input.activationKey),
    deckSlug,
    saleId: input.saleId,
  });
  return telegramStudyStartUrl(token);
}