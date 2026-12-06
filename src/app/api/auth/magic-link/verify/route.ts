import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { completeBuyerMagicLinkSignIn } from "@/lib/buyer/complete-magic-link-sign-in";
import {
  consumeBuyerMagicLinkToken,
  isBuyerMagicLinkReady,
  verifyBuyerMagicLinkTokenShape,
} from "@/lib/buyer/magic-link-token";

export const dynamic = "force-dynamic";

function loginRedirect(request: Request, error: string) {
  return NextResponse.redirect(new URL(`/login?error=${error}`, request.url));
}

function confirmRedirect(request: Request, token: string) {
  return NextResponse.redirect(
    new URL(`/login/confirm?token=${encodeURIComponent(token)}`, request.url),
  );
}

async function readTokenFromPost(request: Request): Promise<string> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => ({}))) as { token?: unknown };
    return typeof body.token === "string" ? body.token.trim() : "";
  }
  const form = await request.formData().catch(() => null);
  if (!form) return "";
  const raw = form.get("token");
  return typeof raw === "string" ? raw.trim() : "";
}

/** Harmless for link scanners: forward to confirm page without consuming the token. */
export async function GET(request: Request) {
  if (!isBuyerMagicLinkReady()) {
    return loginRedirect(request, "unavailable");
  }

  const url = new URL(request.url);
  const token = url.searchParams.get("token")?.trim() ?? "";
  if (!token || !verifyBuyerMagicLinkTokenShape(token)) {
    return loginRedirect(request, "link");
  }

  return confirmRedirect(request, token);
}

export async function POST(request: Request) {
  if (!isBuyerMagicLinkReady()) {
    return loginRedirect(request, "unavailable");
  }

  const token = await readTokenFromPost(request);
  const grant = await consumeBuyerMagicLinkToken(token);
  if (!grant) {
    return loginRedirect(request, "link");
  }

  const jar = await cookies();
  const status = await completeBuyerMagicLinkSignIn(jar, grant);
  if (status !== "ok") {
    return loginRedirect(request, "unavailable");
  }

  return NextResponse.redirect(new URL("/account", request.url));
}