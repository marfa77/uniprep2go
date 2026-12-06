import { cookies } from "next/headers";
import { BUYER_SESSION_COOKIE, verifyBuyerSession } from "./session-token";

export async function getBuyerSession(): Promise<{ email: string } | null> {
  const jar = await cookies();
  return verifyBuyerSession(jar.get(BUYER_SESSION_COOKIE)?.value);
}