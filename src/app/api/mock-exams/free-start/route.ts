import { cookies } from "next/headers";
import {
  MOCK_ATTEMPT_GRANT_COOKIE,
  MOCK_ATTEMPT_GRANT_MAX_AGE,
  signMockAttemptGrant,
} from "@/lib/mock-attempt-grant";
import { beginOrResumeFreeAttemptIp } from "@/lib/mock-exams/free-attempt-ip-store";
import { trustedClientIp } from "@/lib/mock-exams/free-attempt-ip";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { isMockPaywallEnabled } from "@/lib/mock-exams/mock-pass";
import { isPreviewQaFreeBypass } from "@/lib/mock-exams/preview-qa-free";

export const dynamic = "force-dynamic";

function issueFreeGrant(mockSlug: string, jar: Awaited<ReturnType<typeof cookies>>) {
  const token = signMockAttemptGrant(mockSlug, true);
  if (!token) return false;
  jar.set(MOCK_ATTEMPT_GRANT_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MOCK_ATTEMPT_GRANT_MAX_AGE,
  });
  return true;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { mockSlug?: unknown };
    const mockSlug = typeof body.mockSlug === "string" ? body.mockSlug.trim() : "";
    const previewQa = isPreviewQaFreeBypass(request.headers);

    if (!isMockPaywallEnabled()) {
      if (mockSlug && getMockExamConfig(mockSlug)) {
        const jar = await cookies();
        const token = signMockAttemptGrant(mockSlug, true);
        if (token) {
          jar.set(MOCK_ATTEMPT_GRANT_COOKIE, token, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: MOCK_ATTEMPT_GRANT_MAX_AGE,
          });
        }
      }
      return Response.json({ ok: true, open: true });
    }

    if (previewQa && mockSlug && getMockExamConfig(mockSlug)) {
      const jar = await cookies();
      issueFreeGrant(mockSlug, jar);
      return Response.json({ ok: true, previewQa: true });
    }

    const ip = trustedClientIp(request.headers);
    if (!ip) {
      if (mockSlug && getMockExamConfig(mockSlug)) {
        const jar = await cookies();
        issueFreeGrant(mockSlug, jar);
      }
      return Response.json({ ok: true, skipped: true });
    }

    const begin = await beginOrResumeFreeAttemptIp(ip, mockSlug || undefined);
    if (begin === "used") {
      return Response.json(
        {
          ok: false,
          code: "free_used",
          message: "Your free mock is used. Unlock unlimited attempts to continue.",
        },
        { status: 402 },
      );
    }

    if (mockSlug && getMockExamConfig(mockSlug)) {
      const jar = await cookies();
      issueFreeGrant(mockSlug, jar);
    }

    return Response.json({
      ok: true,
      skipped: begin === "unavailable",
      resume: begin === "resume",
    });
  } catch (error) {
    console.error("[mock-exams/free-start] failed", error);
    return Response.json({ ok: true, skipped: true });
  }
}
