import { verifyExamPassLicense } from "@/lib/exam-sku-access";
import { hashExamPassKey } from "@/lib/exam-pass-store";
import { deckSlugForExamSlugInBot } from "@/lib/study/deck-manifest";
import { bindTelegramExamPass } from "@/lib/study/telegram-bind-store";
import { studyKeyAttemptAllowed } from "@/lib/study/telegram-key-rate-limit";
import { validateTelegramInitData, type TelegramWebAppUser } from "@/lib/telegram-webapp-auth";

export const dynamic = "force-dynamic";

function devUser(initData: unknown): TelegramWebAppUser | null {
  if (process.env.NODE_ENV === "production") return null;
  return initData === "dev" ? { id: 1, first_name: "Dev" } : null;
}

export async function POST(request: Request) {
  let body: { initData?: unknown; licenseKey?: unknown };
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

  const licenseKey = typeof body.licenseKey === "string" ? body.licenseKey.trim() : "";
  if (!licenseKey) {
    return Response.json({ ok: false, message: "Paste your Exam Pass activation key." }, { status: 400 });
  }

  const allowed = await studyKeyAttemptAllowed(user.id);
  if (!allowed) {
    return Response.json(
      { ok: false, message: "Too many tries. Wait about 15 minutes and try again." },
      { status: 429 },
    );
  }

  const verified = await verifyExamPassLicense(licenseKey);
  if (!verified.ok) {
    return Response.json({ ok: false, message: verified.message }, { status: 400 });
  }

  await bindTelegramExamPass({
    telegramUserId: user.id,
    examSlug: verified.examSlug,
    licenseHash: hashExamPassKey(licenseKey),
    saleId: verified.saleId,
    email: verified.email,
  });

  const deckSlug = verified.deckSlug ?? deckSlugForExamSlugInBot(verified.examSlug);

  return Response.json({
    ok: true,
    examSlug: verified.examSlug,
    deckSlug,
  });
}