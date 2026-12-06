import { siteConfig } from "@/lib/site";

/** Where the Telegram Mini App lives. */
export const STUDY_APP_URL = `${siteConfig.url}/tg`;

export const STUDY_INVITE_TEXT = [
  "UniPrep2Go flashcards",
  "",
  "Study the CFA Level 1 deck right here in Telegram. Tap a card to see the answer, swipe right if you knew it, left to see it again.",
  "Cards you know come back days later; cards you miss come back in minutes. Progress is saved to your Telegram account.",
].join("\n");

export const STUDY_BUTTON_TEXT = "Open flashcards";

/** Payload for sendMessage with an inline button that opens the Mini App. */
export function studyInvitePayload(chatId: number | string) {
  return {
    chat_id: chatId,
    text: STUDY_INVITE_TEXT,
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: STUDY_BUTTON_TEXT, web_app: { url: STUDY_APP_URL } }]],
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

/** Reply with the "Open flashcards" button and pin the Mini App to this chat's menu button. */
export async function sendStudyInvite(chatId: number | string): Promise<boolean> {
  const sent = await callTelegram("sendMessage", studyInvitePayload(chatId));
  await callTelegram("setChatMenuButton", {
    chat_id: chatId,
    menu_button: { type: "web_app", text: "Flashcards", web_app: { url: STUDY_APP_URL } },
  });
  return sent;
}
