"use client";

import Link from "next/link";
import { useState } from "react";
import {
  RANGE_LABELS,
  computeRate,
  computeTotals,
  formatRate,
  isAllZero,
  type BankFunnelRow,
  type MockPassFunnelRow,
  type RangeId,
  type StatsRow,
} from "@/lib/admin-stats-shared";
import { DataTable, type Column } from "./data-table";

export type RangeData = {
  mockRows: StatsRow[];
  deckRows: StatsRow[];
  mockPassRows: MockPassFunnelRow[];
  bankRows: BankFunnelRow[];
  bankTotals: Array<{ name: string; label: string; count: number }>;
  /** Shown when the window starts before daily tracking began, or all-time is unavailable. */
  note: string | null;
};

export type PaymentCard = {
  id: string;
  label: string;
  week: number;
  month: number;
  all: number;
  priceUsd: number | null;
};

export type LatestRedemption = { key: string; date: string; ts: number; product: string; email: string };

export type PaymentsData = {
  cards: PaymentCard[];
  latest: LatestRedemption[];
  message: string | null;
};

const link = (row: { href: string; title: string }) => (
  <Link href={row.href} className="underline" target="_blank">
    {row.title}
  </Link>
);

function mockColumns(): Column<StatsRow>[] {
  return [
    { key: "title", label: "Name", get: (r) => r.title, render: link, text: true },
    { key: "views", label: "Views", get: (r) => r.views },
    { key: "second", label: "Test starts", get: (r) => r.second },
    { key: "bank", label: "Bank opens", get: (r) => r.bank ?? 0 },
    { key: "engaged", label: "Engaged (test or bank)", get: (r) => r.engaged ?? 0 },
    { key: "third", label: "Completions", get: (r) => r.third },
    { key: "rate", label: "Start rate (test)", get: (r) => r.rate, render: (r) => formatRate(r.rate) },
    { key: "engagedRate", label: "Engaged rate", get: (r) => r.engagedRate ?? null, render: (r) => formatRate(r.engagedRate ?? null) },
    { key: "mockPassClicks", label: "Mock Pass checkout clicks", get: (r) => r.mockPassClicks ?? 0 },
  ];
}

function deckColumns(): Column<StatsRow>[] {
  return [
    { key: "title", label: "Name", get: (r) => r.title, render: link, text: true },
    { key: "views", label: "Views", get: (r) => r.views },
    { key: "second", label: "Checkout intents", get: (r) => r.second },
    { key: "third", label: "Checkout clicks", get: (r) => r.third },
    { key: "rate", label: "Checkout rate", get: (r) => r.rate, render: (r) => formatRate(r.rate) },
  ];
}

function Cards({ payments, range }: { payments: PaymentsData; range: RangeId }) {
  return (
    <div className="mt-2 grid gap-3 sm:grid-cols-3">
      {payments.cards.map((card) => {
        const cells: Array<[RangeId, string, number]> = [
          ["week", "Last 7 days", card.week],
          ["month", "Last 30 days", card.month],
          ["all", "All time", card.all],
        ];
        const selected = card[range];
        return (
          <div key={card.id} className="border border-line bg-white p-4">
            <h3 className="text-sm font-semibold">{card.label}</h3>
            <p className="mt-2 text-3xl font-semibold">{selected}</p>
            <p className="text-xs text-muted">
              redeemed keys · {RANGE_LABELS[range]}
              {card.priceUsd !== null ? ` · est. $${selected * card.priceUsd} (count × $${card.priceUsd})` : ""}
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
              {cells.map(([id, label, value]) => (
                <div key={id} className={id === range ? "font-semibold" : "text-muted"}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        );
      })}
    </div>
  );
}

export function StatsDashboard({
  ranges,
  payments,
  lifetimeAvailable,
}: {
  ranges: Record<RangeId, RangeData>;
  payments: PaymentsData;
  lifetimeAvailable: boolean;
}) {
  const [range, setRange] = useState<RangeId>("all");
  const data = ranges[range];

  const mockTotals = computeTotals(data.mockRows);
  const mockEngaged = data.mockRows.reduce((s, r) => s + (r.engaged ?? 0), 0);
  const deckTotals = computeTotals(data.deckRows);
  const mockPassSum = (key: "paywall" | "checkout" | "redeem") =>
    data.mockPassRows.reduce((sum, r) => sum + r[key], 0);
  const bankSum = (key: "carousel" | "flips" | "paywall" | "checkout" | "redeem") =>
    data.bankRows.reduce((sum, r) => sum + r[key], 0);

  return (
    <div>
      <div className="mt-6 inline-flex border border-line" role="tablist">
        {(["all", "month", "week"] as const).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={range === id}
            onClick={() => setRange(id)}
            className={`px-4 py-2 text-sm ${range === id ? "bg-navy text-white" : "bg-white"}`}
          >
            {RANGE_LABELS[id]}
          </button>
        ))}
      </div>
      {range === "all" && !lifetimeAvailable ? (
        <p className="mt-3 text-sm text-muted">
          Lifetime unique counts are unavailable in memory mode (no Redis); showing the in-memory period instead.
        </p>
      ) : null}
      {data.note ? <p className="mt-3 text-sm text-muted">{data.note}</p> : null}

      {/* Payments: always keyed to the redemption dates, so the cards ignore funnel storage gaps. */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">Payments (license keys redeemed)</h2>
        <p className="mt-1 text-xs text-muted">
          A paid sale is counted when its license key is redeemed on the site. Unlimited/owner keys are excluded.
          Catalog Key counting starts from the deploy of this change. Revenue is an estimate (count × list price).
        </p>
        {payments.message ? <p className="mt-2 text-sm text-red-700">{payments.message}</p> : null}
        <Cards payments={payments} range={range} />
        <DataTable
          title="Latest 20 redemptions"
          rows={payments.latest}
          columns={[
            { key: "ts", label: "Date", get: (r) => r.ts, render: (r) => r.date },
            { key: "product", label: "Product", get: (r) => r.product, text: true },
            { key: "email", label: "Email", get: (r) => r.email, text: true },
          ]}
          rowKey={(r) => r.key}
          isZero={() => false}
        />
      </section>

      <p className="mt-8 text-xs text-muted">
        Bank opens / Engaged lifetime counting starts from the deploy of this change (Month/Week from the daily-tracking start). Funnel counts below are EVENT counts (not unique visitors) unless the column says otherwise; Views, Starts,
        Completions and Checkout intents/clicks in the mock and deck tables are unique visitors.
      </p>

      <DataTable
        key={`${range}-mocks`}
        title="Mock exams"
        rows={data.mockRows}
        columns={mockColumns()}
        rowKey={(r) => r.slug}
        isZero={isAllZero}
        defaultKey="views"
        footer={[
          `Total (${data.mockRows.length})`,
          mockTotals.views,
          mockTotals.second,
          data.mockRows.reduce((s, r) => s + (r.bank ?? 0), 0),
          mockEngaged,
          mockTotals.third,
          formatRate(mockTotals.rate),
          formatRate(computeRate(mockEngaged, mockTotals.views)),
          data.mockRows.reduce((s, r) => s + (r.mockPassClicks ?? 0), 0),
        ]}
      />

      <DataTable
        key={`${range}-mockpass`}
        title="Mock Pass funnel per mock (events)"
        rows={data.mockPassRows}
        columns={[
          { key: "title", label: "Mock", get: (r) => r.title, render: link, text: true },
          { key: "checkout", label: "Checkout clicks", get: (r) => r.checkout },
          { key: "paywall", label: "Paywall views", get: (r) => r.paywall },
          { key: "redeem", label: "Redeems", get: (r) => r.redeem },
        ]}
        rowKey={(r) => r.slug}
        isZero={(r) => r.checkout === 0 && r.paywall === 0 && r.redeem === 0}
        defaultKey="checkout"
        footer={["Total", mockPassSum("checkout"), mockPassSum("paywall"), mockPassSum("redeem")]}
      />

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Flips: Bank Pass totals (events)</h2>
        <dl className="mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
          {[...data.bankTotals]
            .sort((a, b) => b.count - a.count)
            .map((t) => (
              <div key={t.name} className="border border-line bg-white p-3">
                <dt className="text-xs text-muted">{t.label}</dt>
                <dd className="text-xl font-semibold">{t.count}</dd>
              </div>
            ))}
        </dl>
      </section>

      <DataTable
        key={`${range}-bank`}
        title="Flips per mock (events)"
        rows={data.bankRows}
        columns={[
          { key: "title", label: "Mock", get: (r) => r.title, render: link, text: true },
          { key: "flips", label: "Card flips", get: (r) => r.flips },
          { key: "carousel", label: "Carousel views", get: (r) => r.carousel },
          { key: "paywall", label: "Bank paywall views", get: (r) => r.paywall },
          { key: "checkout", label: "Bank checkout clicks", get: (r) => r.checkout },
          { key: "redeem", label: "Bank redeems", get: (r) => r.redeem },
        ]}
        rowKey={(r) => r.slug}
        isZero={(r) => r.flips + r.carousel + r.paywall + r.checkout + r.redeem === 0}
        defaultKey="flips"
        footer={[
          "Total",
          bankSum("flips"),
          bankSum("carousel"),
          bankSum("paywall"),
          bankSum("checkout"),
          bankSum("redeem"),
        ]}
      />

      <DataTable
        key={`${range}-decks`}
        title="Anki decks (all available decks)"
        rows={data.deckRows}
        columns={deckColumns()}
        rowKey={(r) => r.slug}
        isZero={isAllZero}
        defaultKey="views"
        footer={[
          `Total (${data.deckRows.length})`,
          deckTotals.views,
          deckTotals.second,
          deckTotals.third,
          formatRate(deckTotals.rate),
        ]}
      />
    </div>
  );
}
