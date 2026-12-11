import { safeLocalGet, safeLocalSet, safeParseJson } from "@/lib/safe-storage";

export type BankHandoff = { questionIds: string[]; repairTopicIds: string[] };

const handoffKey = (slug: string) => `uniprep2go:bank-handoff:${slug}`;

export function readBankHandoff(slug: string): BankHandoff {
  const parsed = safeParseJson<Partial<BankHandoff>>(safeLocalGet(handoffKey(slug)));
  if (!parsed) return { questionIds: [], repairTopicIds: [] };
  return {
    questionIds: Array.isArray(parsed.questionIds) ? parsed.questionIds.filter((id) => typeof id === "string") : [],
    repairTopicIds: Array.isArray(parsed.repairTopicIds)
      ? parsed.repairTopicIds.filter((id) => typeof id === "string").slice(0, 3)
      : [],
  };
}

export function writeBankHandoff(
  slug: string,
  handoff: { questionIds: string[]; repairTopicIds: string[] },
) {
  safeLocalSet(
    handoffKey(slug),
    JSON.stringify({
      at: new Date().toISOString(),
      questionIds: handoff.questionIds,
      repairTopicIds: handoff.repairTopicIds.slice(0, 3),
    }),
  );
}