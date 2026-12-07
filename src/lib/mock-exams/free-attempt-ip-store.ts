import { getRedisClient } from "@/lib/redis";
import {
  FREE_ATTEMPT_IP_TTL_SECONDS,
  type FreeAttemptIpPayload,
  freeAttemptIpKey,
  parseFreeAttemptIpValue,
  serializeFreeAttemptIpPayload,
} from "./free-attempt-ip";

export type BeginFreeAttemptIpResult = "claimed" | "resume" | "used" | "unavailable";

export async function beginOrResumeFreeAttemptIp(ip: string): Promise<BeginFreeAttemptIpResult> {
  const trimmed = ip.trim();
  const client = getRedisClient();
  if (!trimmed || !client) return "unavailable";
  const key = freeAttemptIpKey(trimmed);
  const startedPayload = serializeFreeAttemptIpPayload({
    status: "started",
    startedAt: new Date().toISOString(),
  });
  try {
    const claimed = await client.set(key, startedPayload, {
      nx: true,
      ex: FREE_ATTEMPT_IP_TTL_SECONDS,
    });
    if (claimed === "OK") return "claimed";

    const existing = parseFreeAttemptIpValue(await client.get(key));
    if (!existing) return "claimed";
    if (existing.status === "completed") return "used";
    return "resume";
  } catch (error) {
    console.error("[free-attempt-ip] begin failed", error);
    return "unavailable";
  }
}

export async function completeFreeAttemptIp(ip: string): Promise<void> {
  const trimmed = ip.trim();
  const client = getRedisClient();
  if (!trimmed || !client) return;
  const key = freeAttemptIpKey(trimmed);
  try {
    const existing = parseFreeAttemptIpValue(await client.get(key));
    const startedAt = existing?.startedAt ?? new Date().toISOString();
    const payload: FreeAttemptIpPayload = {
      status: "completed",
      startedAt,
      completedAt: new Date().toISOString(),
    };
    await client.set(key, serializeFreeAttemptIpPayload(payload), {
      ex: FREE_ATTEMPT_IP_TTL_SECONDS,
    });
  } catch (error) {
    console.error("[free-attempt-ip] complete failed", error);
  }
}

/** @deprecated Use beginOrResumeFreeAttemptIp — kept for narrow test imports. */
export async function claimFreeAttemptIp(ip: string): Promise<"claimed" | "used" | "unavailable"> {
  const result = await beginOrResumeFreeAttemptIp(ip);
  if (result === "resume") return "used";
  return result;
}