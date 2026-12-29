import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getAdminPassword, ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-auth";
import { getRedemptions } from "@/lib/admin-redemptions";
import { getAdminFunnelRanges, getAdminProductStats, type AdminRangeFunnel } from "@/lib/admin-stats";
import {
  REDEMPTION_PRODUCTS,
  bankEventTotals,
  buildAllDeckRows,
  buildBankRows,
  buildMockPassRows,
  buildMockRow,
  countRedemptions,
  latestRedemptions,
  parseMockFunnelSources,
  splitProductKeys,
  type RangeId,
} from "@/lib/admin-stats-shared";
import { PAGE_FUNNEL_STEPS, aggregateCampaignFunnels, aggregatePageFunnels, queryFunnelEventLog } from "@/lib/funnel-event-log";
import { windowPredatesTracking, windowDates } from "@/lib/funnel-daily";
import { catalogAvailableDecks } from "@/lib/decks";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { loginAction, logoutAction } from "./actions";
import { StatsDashboard, type PaymentsData, type RangeData } from "./stats-tables";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin stats",
  robots: { index: false, follow: false },
};

const mockTitle = (slug: string) => getMockExamConfig(slug)?.title;

function buildRange(funnel: AdminRangeFunnel, note: string | null): RangeData {
  const parsed = parseMockFunnelSources(funnel.bySource);
  const { mocks } = splitProductKeys(Object.keys(funnel.products));
  const mockSlugs = [...new Set([...mocks, ...Object.keys(parsed.mockPass)])];
  return {
    mockRows: mockSlugs.map((slug) =>
      buildMockRow(slug, funnel.products[`mock:${slug}`], mockTitle(slug), parsed.mockPass[slug]?.checkout ?? 0),
    ),
    deckRows: buildAllDeckRows(
      catalogAvailableDecks.map((deck) => ({ slug: deck.slug, title: deck.title })),
      funnel.products,
    ),
    mockPassRows: buildMockPassRows(parsed.mockPass, mockTitle),
    bankRows: buildBankRows(parsed.bank, mockTitle),
    bankTotals: bankEventTotals(funnel.byEvent),
    note,
  };
}

export default async function AdminStatsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const password = getAdminPassword();

  if (!password) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-xl font-semibold">Admin dashboard not configured</h1>
        <p className="mt-2 text-muted">Access is denied until the admin password is set on the server.</p>
      </main>
    );
  }

  const cookieStore = await cookies();
  const authed = verifyAdminToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value, password);

  if (!authed) {
    const { error } = await searchParams;
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-xl font-semibold">Admin stats</h1>
        <form action={loginAction} className="mt-6 flex flex-col gap-3">
          <label className="text-sm text-muted" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            className="border border-line bg-white px-3 py-2"
          />
          {error ? <p className="text-sm text-red-700">Wrong password.</p> : null}
          <button type="submit" className="bg-navy px-4 py-2 text-white">
            Sign in
          </button>
        </form>
      </main>
    );
  }

  const stats = await getAdminProductStats();
  const monthDates = windowDates(30);
  const campaignFrom = monthDates[monthDates.length - 1] ?? monthDates[0];
  const campaignTo = monthDates[0] ?? campaignFrom;
  const [funnel, redemptions, campaignEvents] = await Promise.all([
    getAdminFunnelRanges(stats),
    getRedemptions(),
    queryFunnelEventLog({ from: campaignFrom, to: campaignTo }),
  ]);
  const pageFunnel = aggregatePageFunnels(campaignEvents).slice(0, 26);
  const campaignFunnel = aggregateCampaignFunnels(campaignEvents).slice(0, 12);

  const windowNote = (dates: string[]) =>
    windowPredatesTracking(dates, funnel.all.dailyStartedOn)
      ? `Daily tracking started ${funnel.all.dailyStartedOn ?? "(no daily data yet)"} — earlier days not included.`
      : null;
  const ranges: Record<RangeId, RangeData> = {
    all: buildRange(funnel.all, null),
    month: buildRange(funnel.month, windowNote(funnel.windows.month)),
    week: buildRange(funnel.week, windowNote(funnel.windows.week)),
  };

  const labelOf = Object.fromEntries(REDEMPTION_PRODUCTS.map((p) => [p.id, p.label]));
  const payments: PaymentsData = {
    cards: REDEMPTION_PRODUCTS.map((p) => ({
      id: p.id,
      label: p.label,
      priceUsd: p.priceUsd,
      ...countRedemptions(redemptions.redemptions, p.id),
    })),
    latest: latestRedemptions(redemptions.redemptions, 20).map((r, i) => ({
      key: `${r.redeemedAt}-${i}`,
      ts: Date.parse(r.redeemedAt),
      date: r.redeemedAt.slice(0, 16).replace("T", " "),
      product: labelOf[r.product],
      email: r.email ?? "—",
    })),
    message: redemptions.ok ? null : (redemptions.message ?? null),
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Admin stats</h1>
        <form action={logoutAction}>
          <button type="submit" className="border border-line px-3 py-1 text-sm">
            Log out
          </button>
        </form>
      </div>
      <p className="mt-1 text-sm text-muted">
        Storage: {stats.storage} · Updated {stats.updatedAt}
      </p>
      <StatsDashboard ranges={ranges} payments={payments} lifetimeAvailable={stats.lifetimeAvailable} />
      <section className="mt-10">
        <h2 className="text-lg font-semibold">From test to purchase (last 30 days)</h2>
        <p className="mt-1 text-sm text-muted">
          People, not clicks. Payment form, closed and failed are counted from 29 December 2026.
        </p>
        <div className="mt-3 overflow-x-auto border border-line bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-paper">
              <tr>
                <th className="px-3 py-2 font-semibold">Page</th>
                {PAGE_FUNNEL_STEPS.map((step) => (
                  <th className="px-3 py-2 font-semibold" key={step.key}>
                    {step.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageFunnel.length === 0 ? (
                <tr>
                  <td className="px-3 py-3 text-muted" colSpan={PAGE_FUNNEL_STEPS.length + 1}>
                    No events in this window yet.
                  </td>
                </tr>
              ) : (
                pageFunnel.map((row) => (
                  <tr className="border-t border-line" key={row.page}>
                    <td className="px-3 py-2 font-mono text-xs">{row.page}</td>
                    {PAGE_FUNNEL_STEPS.map((step) => (
                      <td className="px-3 py-2" key={step.key}>
                        {row[step.key]}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-lg font-semibold">Campaign funnel (last 30 days)</h2>
        <p className="mt-1 text-sm text-muted">
          Counts by utm_campaign from the event log. Export:{" "}
          <code className="text-xs">GET /api/admin/events-export?from={campaignFrom}&amp;to={campaignTo}&amp;funnel=1</code>
        </p>
        <div className="mt-3 overflow-x-auto border border-line bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-paper">
              <tr>
                <th className="px-3 py-2 font-semibold">utm_campaign</th>
                <th className="px-3 py-2 font-semibold">Landing</th>
                <th className="px-3 py-2 font-semibold">Started</th>
                <th className="px-3 py-2 font-semibold">Paywall</th>
                <th className="px-3 py-2 font-semibold">Mock Pass click</th>
                <th className="px-3 py-2 font-semibold">Deck click</th>
                <th className="px-3 py-2 font-semibold">Purchase</th>
              </tr>
            </thead>
            <tbody>
              {campaignFunnel.length === 0 ? (
                <tr>
                  <td className="px-3 py-3 text-muted" colSpan={7}>
                    No logged events in this window yet.
                  </td>
                </tr>
              ) : (
                campaignFunnel.map((row) => (
                  <tr key={row.utmCampaign} className="border-t border-line">
                    <td className="px-3 py-2 font-mono text-xs">{row.utmCampaign}</td>
                    <td className="px-3 py-2">{row.mockLandingView}</td>
                    <td className="px-3 py-2">{row.mockStarted}</td>
                    <td className="px-3 py-2">{row.mockPaywallView}</td>
                    <td className="px-3 py-2">{row.mockPassCheckoutClick}</td>
                    <td className="px-3 py-2">{row.checkoutClick}</td>
                    <td className="px-3 py-2">{row.purchase}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
