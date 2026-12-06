import {
  DEFAULT_STUDY_DECK,
  hasFullAccess,
  isStudyDeckSlug,
  loadStudyDeck,
  previewCards,
} from "@/lib/study/deck-store";
import { validateTelegramInitData, type TelegramWebAppUser } from "@/lib/telegram-webapp-auth";

export const dynamic = "force-dynamic";

/** Local development outside Telegram: send initData "dev" to act as user 1. Never in production. */
function devUser(initData: unknown): TelegramWebAppUser | null {
  if (process.env.NODE_ENV === "production") return null;
  return initData === "dev" ? { id: 1, first_name: "Dev" } : null;
}

export async function POST(request: Request) {
  let body: { initData?: unknown; slug?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ ok: false, message: "Bad request." }, { status: 400 });
  }

  let user = devUser(body.initData);
  if (!user) {
    const auth = validateTelegramInitData(typeof body.initData === "string" ? body.initData : null);
    if (!auth.ok) {
      const status = auth.reason === "no_token" ? 503 : 401;
      return Response.json(
        { ok: false, message: "Open this page from the UniPrep2Go bot in Telegram." },
        { status },
      );
    }
    user = auth.user;
  }

  const slug = body.slug === undefined ? DEFAULT_STUDY_DECK : body.slug;
  if (!isStudyDeckSlug(slug)) {
    return Response.json({ ok: false, message: "This deck is not in the study app yet." }, { status: 404 });
  }

  const deck = await loadStudyDeck(slug);
  if (!deck) return Response.json({ ok: false, message: "Deck not found." }, { status: 404 });

  const full = await hasFullAccess(user, slug);
  const cards = full ? deck.cards : previewCards(deck.cards);

  return Response.json(
    {
      ok: true,
      slug: deck.slug,
      title: deck.title,
      access: full ? "full" : "preview",
      total: deck.cards.length,
      cards,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
