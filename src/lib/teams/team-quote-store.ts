import "server-only";
import { getRedisClient } from "@/lib/redis";

export type TeamQuoteLead = {
  id: string;
  submittedAt: string;
  company: string;
  email: string;
  /** Free-text exam list from the quote form (catalog picks or custom). */
  exams: string;
  /** Catalog slugs from autocomplete picks (not shown in the visible exams field). */
  examSlugs?: string[];
  seats: number;
  country: string;
  message: string;
  preselectedExam?: string;
  referrerPath?: string;
  geoCountry?: string;
};

const ALL_LEADS_KEY = "team-quote:leads";

type Memory = { lists: Map<string, unknown[]> };
const holder = globalThis as typeof globalThis & { __uniprep2goTeamQuotes?: Memory };
const memory = () => (holder.__uniprep2goTeamQuotes ??= { lists: new Map() });

export async function appendTeamQuoteLead(lead: TeamQuoteLead): Promise<void> {
  const client = getRedisClient();
  if (client) {
    await client.rpush(ALL_LEADS_KEY, lead);
    return;
  }
  memory().lists.set(ALL_LEADS_KEY, [...(memory().lists.get(ALL_LEADS_KEY) ?? []), lead]);
}

export async function readTeamQuoteLeads(limit = 50): Promise<TeamQuoteLead[]> {
  const client = getRedisClient();
  if (client) {
    const rows = await client.lrange<TeamQuoteLead>(ALL_LEADS_KEY, -limit, -1);
    return rows ?? [];
  }
  const list = (memory().lists.get(ALL_LEADS_KEY) as TeamQuoteLead[] | undefined) ?? [];
  return list.slice(-limit);
}