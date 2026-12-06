import { checkBuyerMagicLinkRateLimit } from "@/lib/buyer/magic-link-rate-limit";
import { issueBuyerMagicLinkToken, isBuyerMagicLinkReady } from "@/lib/buyer/magic-link-token";
import { sendBuyerMagicLinkEmail } from "@/lib/buyer/magic-link-email";
import { isValidBuyerEmail } from "@/lib/buyer/normalize-email";

export const dynamic = "force-dynamic";

const GENERIC_OK = {
  ok: true,
  message: "If that address has UniPrep2Go purchases, we sent a one-time sign-in link.",
};

function clientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || null;
  return request.headers.get("x-real-ip")?.trim() || null;
}

export async function POST(request: Request) {
  if (!isBuyerMagicLinkReady()) {
    return Response.json(
      { ok: false, message: "Sign-in is temporarily unavailable." },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => ({}))) as { email?: unknown };
  const email = typeof body.email === "string" ? body.email : "";
  if (!isValidBuyerEmail(email)) {
    return Response.json(GENERIC_OK);
  }

  const rl = await checkBuyerMagicLinkRateLimit({ email, ip: clientIp(request) });
  if (rl === "limited") {
    return Response.json(GENERIC_OK);
  }

  const token = await issueBuyerMagicLinkToken(email);
  if (token) {
    const sent = await sendBuyerMagicLinkEmail({ email, token });
    if (!sent && process.env.NODE_ENV !== "production") {
      console.info("[buyer-magic] email skipped (no RESEND_API_KEY)", email);
    }
  }

  return Response.json(GENERIC_OK);
}