import { cookies } from "next/headers";
import { BUYER_SESSION_COOKIE } from "@/lib/buyer/session-token";

export const dynamic = "force-dynamic";

export async function POST() {
  const jar = await cookies();
  jar.set(BUYER_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return Response.json({ ok: true });
}