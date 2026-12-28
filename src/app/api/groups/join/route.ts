import { cookies } from "next/headers";
import { normalizeCertificateName } from "@/lib/certificates/certificate";
import {
  EXAM_PASS_COOKIE, EXAM_PASS_COOKIE_MAX_AGE, signExamPassSession, verifyExamPassSession,
} from "@/lib/exam-pass-token";
import { findGroupByCode, findSeat, joinGroup, normalizeJoinCode } from "@/lib/groups/group-store";

export const dynamic = "force-dynamic";

const MESSAGES = {
  not_found: "We do not know this code. Check it with your organizer.",
  closed: "This group no longer takes new learners. Ask your organizer.",
  full: "All seats in this group are taken. Ask your organizer to add more.",
} as const;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { code?: unknown; name?: unknown };
  const code = typeof body.code === "string" ? normalizeJoinCode(body.code) : null;
  if (!code) return Response.json({ ok: false, message: MESSAGES.not_found }, { status: 404 });
  const name = normalizeCertificateName(body.name);
  if (!name) {
    return Response.json(
      { ok: false, message: "Enter your name in Latin, Cyrillic or Greek letters, up to 60 characters." },
      { status: 400 },
    );
  }

  try {
    const jar = await cookies();
    const entries = verifyExamPassSession(jar.get(EXAM_PASS_COOKIE)?.value)?.entries ?? {};
    // Joining twice from one browser must not use a second seat.
    const group = await findGroupByCode(code);
    if (group) {
      const seat = await findSeat(entries[group.examSlugs[0]!]);
      if (seat?.groupId === group.id) return Response.json({ ok: true });
    }

    const joined = await joinGroup(code, name);
    if (!joined.ok) return Response.json({ ok: false, message: MESSAGES[joined.reason] }, { status: joined.reason === "not_found" ? 404 : 409 });
    const token = signExamPassSession({ ...entries, ...joined.passes });
    if (!token) throw new Error("Exam Pass sessions are not configured");
    jar.set(EXAM_PASS_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: EXAM_PASS_COOKIE_MAX_AGE,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[groups/join] failed", error);
    return Response.json({ ok: false, message: "That did not work. Please try again in a minute." }, { status: 500 });
  }
}
