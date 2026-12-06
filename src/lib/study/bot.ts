import { siteConfig } from "@/lib/site";
import { isAdminTelegramChat } from "@/lib/study/telegram-admin";

/** Where the Telegram Mini App lives. */
export const STUDY_APP_URL = `${siteConfig.url}/tg`;

export const STUDY_BUTTON_TEXT = "Open flashcards";

export function studyAppUrlForDeck(deckSlug?: string): string {
  if (!deckSlug) return STUDY_APP_URL;
  return `${STUDY_APP_URL}?deck=${encodeURIComponent(deckSlug)}`;
}

export function studyInviteText(deckTitle?: string): string {
  const title = deckTitle?.trim() || "UniPrep2Go";
  return [
    `${title} flashcards`,
    "",
    "Study inside Telegram: tap a card for the answer, swipe right if you knew it, left to see it again.",
    "Progress saves to your Telegram account.",
    "",
    "Preview decks show 3 cards per topic. Exam Pass buyers get every card for exams they own.",
  ].join("\n");
}

/** Payload for sendMessage with an inline button that opens the Mini App. */
export function studyInvitePayload(chatId: number | string, options?: { deckSlug?: string; deckTitle?: string }) {
  const url = studyAppUrlForDeck(options?.deckSlug);
  return {
    chat_id: chatId,
    text: studyInviteText(options?.deckTitle),
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: STUDY_BUTTON_TEXT, web_app: { url } }]],
    },
  };
}

async function callTelegram(method: string, body: unknown): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.warn("[study-bot] TELEGRAM_BOT_TOKEN is not configured");
    return false;
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) console.error(`[study-bot] ${method} failed`, await res.text());
  return res.ok;
}

/** Reply with flashcards button; set menu for learners only (not the admin dashboard chat). */
export async function sendStudyInvite(
  chatId: number | string,
  options?: { deckSlug?: string; deckTitle?: string },
): Promise<boolean> {
  const sent = await callTelegram("sendMessage", studyInvitePayload(chatId, options));
  if (!isAdminTelegramChat(chatId)) {
    await callTelegram("setChatMenuButton", {
      chat_id: chatId,
      menu_button: {
        type: "web_app",
        text: "Flashcards",
        web_app: { url: studyAppUrlForDeck(options?.deckSlug) },
      },
    });
  }
  return sent;
}