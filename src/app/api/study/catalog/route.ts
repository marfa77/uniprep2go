import { publicExamPassCheckoutPath } from "@/lib/public-buy-surfaces";
import { absoluteUrl } from "@/lib/site";
import { studyManifestDecks } from "@/lib/study/deck-manifest";
import { hasFullAccess, isStudyDeckSlug, loadStudyDeck, previewCards } from "@/lib/study/deck-store";
import { listTelegramExamBinds } from "@/lib/study/telegram-bind-store";
import { validateTelegramInitData, type TelegramWebAppUser } from "@/lib/telegram-webapp-auth";

export const dynamic = "force-dynamic";

function devUser(initData: unknown): TelegramWebAppUser | null {
  if (process.env.NODE_ENV === "production") return null;
  return initData === "dev" ? { id: 1, first_name: "Dev" } : null;
}

export async function POST(request: Request) {
  let body: { initData?: unknown };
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

  const binds = await listTelegramExamBinds(user.id);
  const ownedExamSlugs = new Set(binds.map((b) => b.examSlug));

  const decks = await Promise.all(
    studyManifestDecks().map(async (entry) => {
      const full = ownedExamSlugs.has(entry.examSlug) || (await hasFullAccess(user!, entry.slug));
      const loaded = isStudyDeckSlug(entry.slug) ? await loadStudyDeck(entry.slug) : null;
      const checkoutPath = publicExamPassCheckoutPath({
        examSlug: entry.examSlug,
        deckSlug: entry.slug,
        returnPath: `/tg?deck=${encodeURIComponent(entry.slug)}`,
      });
      return {
        slug: entry.slug,
        title: entry.title,
        cardCount: loaded?.cards.length ?? entry.cardCount,
        examSlug: entry.examSlug,
        access: full ? ("full" as const) : ("preview" as const),
        previewCount: loaded ? previewCards(loaded.cards).length : null,
        examPassCheckoutUrl: checkoutPath ? absoluteUrl(checkoutPath) : null,
      };
    }),
  );

  const owned = decks.filter((d) => d.access === "full");
  const preview = decks.filter((d) => d.access === "preview");

  return Response.json(
    {
      ok: true,
      owned,
      preview,
      decks,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}