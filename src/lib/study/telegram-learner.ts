import { verifyExamPassLicense } from "@/lib/exam-sku-access";
import { hashExamPassKey } from "@/lib/exam-pass-store";
import { deckSlugForExamSlugInBot } from "@/lib/study/deck-manifest";
import { bindTelegramExamPass } from "@/lib/study/telegram-bind-store";
import { consumeTelegramStartToken } from "@/lib/study/telegram-start-token";
import { studyKeyAttemptAllowed } from "@/lib/study/telegram-key-rate-limit";
import { sendStudyInvite } from "@/lib/study/bot";
import { isAdminTelegramChat } from "@/lib/study/telegram-admin";
import { sendTelegramMessage } from "@/lib/telegram-client";

const EXAM_KEY_RE = /^uniprep-exam-[a-z0-9-]+$/i;

function parseStartPayload(text: string | undefined): string | null {
  if (!text) return null;
  const m = text.trim().match(/^\/start(?:@\w+)?(?:\s+(.+))?$/i);
  return m?.[1]?.trim() || null;
}

function looksLikeExamPassKey(text: string): boolean {
  return EXAM_KEY_RE.test(text.trim());
}

export async function handleLearnerPrivateMessage(input: {
  chatId: number | string;
  text?: string;
  telegramUserId: number;
}): Promise<void> {
  const text = input.text?.trim() ?? "";
  const startPayload = parseStartPayload(text);

  if (startPayload && !startPayload.startsWith("/")) {
    const payload = await consumeTelegramStartToken(startPayload);
    if (payload) {
      await bindTelegramExamPass({
        telegramUserId: input.telegramUserId,
        examSlug: payload.examSlug,
        licenseHash: payload.licenseHash,
        saleId: payload.saleId,
        email: null,
      });
      const deckSlug = payload.deckSlug ?? deckSlugForExamSlugInBot(payload.examSlug);
      await sendTelegramMessage(
        input.chatId,
        "Exam Pass linked to your Telegram account. Open flashcards to study your deck.",
      );
      await sendStudyInvite(input.chatId, { deckSlug: deckSlug ?? undefined });
      return;
    }
    if (startPayload.length > 8) {
      await sendTelegramMessage(
        input.chatId,
        "That link has expired or was already used. Paste your UNIPREP-EXAM activation key here, or buy Exam Pass again for a fresh link on the order page.",
      );
      return;
    }
  }

  if (looksLikeExamPassKey(text)) {
    const allowed = await studyKeyAttemptAllowed(input.telegramUserId);
    if (!allowed) {
      await sendTelegramMessage(input.chatId, "Too many tries. Wait about 15 minutes and try your key again.");
      return;
    }
    const verified = await verifyExamPassLicense(text);
    if (!verified.ok) {
      await sendTelegramMessage(input.chatId, verified.message);
      return;
    }
    await bindTelegramExamPass({
      telegramUserId: input.telegramUserId,
      examSlug: verified.examSlug,
      licenseHash: hashExamPassKey(text),
      saleId: verified.saleId,
      email: verified.email,
    });
    const deckSlug = verified.deckSlug ?? deckSlugForExamSlugInBot(verified.examSlug);
    const deckNote = deckSlug
      ? " Tap Open flashcards to study in Telegram."
      : " This exam has mocks on the site; no Telegram deck is loaded for it yet.";
    await sendTelegramMessage(input.chatId, `Exam Pass activated.${deckNote}`);
    await sendStudyInvite(input.chatId, { deckSlug: deckSlug ?? undefined });
    return;
  }

  await sendStudyInvite(input.chatId);
}

/** True when a learner must not run admin slash commands. */
export function learnerBlockedFromAdminCommand(chatId: number | string): boolean {
  return !isAdminTelegramChat(chatId);
}