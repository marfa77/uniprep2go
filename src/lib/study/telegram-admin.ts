/** Admin Telegram chat — stats, sync, partner tools, assistant. */
export function isAdminTelegramChat(chatId: number | string): boolean {
  const allowed = process.env.TELEGRAM_CHAT_ID?.trim();
  return Boolean(allowed) && String(chatId) === allowed;
}