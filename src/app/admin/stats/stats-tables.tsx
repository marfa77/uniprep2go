"use client";

import Link from "next/link";
import { useState } from "react";
import {
  computeTotals,
  formatRate,
  nextSort,
  sortRows,
  type SortDirection,
  type SortKey,
  type StatsRow,
} from "@/lib/admin-stats-shared";

type RowSet = { mockRows: StatsRow[]; deckRows: StatsRow[] };
type Sort = { key: SortKey; direction: SortDirection };

const DEFAULT_SORT: Sort = { key: "views", direction: "desc" };

function StatsTable({
  title,
  rows,
  labels,
}: {
  title: string;
  rows: StatsRow[];
  labels: { second: string; third: string; rate: string };
}) {
  const [sort, setSort] = useState<Sort>(DEFAULT_SORT);
  const sorted = sortRows(rows, sort.key, sort.direction);
  const totals = computeTotals(rows);

  const columns: Array<{ key: SortKey; label: string }> = [
    { key: "views", label: "Views" },
    { key: "second", label: labels.second },
    { key: "third", label: labels.third },
    { key: "rate", label: labels.rate },
  ];

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2 overflow-x-auto border border-line bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="px-3 py-2">
                <button type="button" onClick={() => setSort(nextSort(sort, "title"))}>
                  Name{sort.key === "title" ? (sort.direction === "desc" ? " ▼" : " ▲") : ""}
                </button>
              </th>
              {columns.map((column) => (
                <th key={column.key} className="px-3 py-2 text-right">
                  <button type="button" onClick={() => setSort(nextSort(sort, column.key))}>
                    {column.label}
                    {sort.key === column.key ? (sort.direction === "desc" ? " ▼" : " ▲") : ""}
                  </button>
                </th>
              ))}
            </tr>
            <tr className="border-b border-line bg-paper font-semibold">
              <td className="px-3 py-2">Total ({rows.length})</td>
              <td className="px-3 py-2 text-right">{totals.views}</td>
              <td className="px-3 py-2 text-right">{totals.second}</td>
              <td className="px-3 py-2 text-right">{totals.third}</td>
              <td className="px-3 py-2 text-right">{formatRate(totals.rate)}</td>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.slug} className="border-b border-line last:border-0">
                <td className="px-3 py-2">
                  <Link href={row.href} className="underline" target="_blank">
                    {row.title}
                  </Link>
                </td>
                <td className="px-3 py-2 text-right">{row.views}</td>
                <td className="px-3 py-2 text-right">{row.second}</td>
                <td className="px-3 py-2 text-right">{row.third}</td>
                <td className="px-3 py-2 text-right">{formatRate(row.rate)}</td>
              </tr>
            ))}
            {sorted.length === 0 ? (
              <tr>
                <td className="px-3 py-4 text-muted" colSpan={5}>
                  No data.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function StatsTables({
  period,
  lifetime,
  lifetimeAvailable,
}: {
  period: RowSet;
  lifetime: RowSet;
  lifetimeAvailable: boolean;
}) {
  const [view, setView] = useState<"period" | "lifetime">("period");
  const data = view === "period" ? period : lifetime;

  return (
    <div>
      <div className="mt-6 inline-flex border border-line" role="tablist">
        {(
          [
            ["period", "Current period"],
            ["lifetime", "All time"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            onClick={() => setView(id)}
            className={`px-4 py-2 text-sm ${view === id ? "bg-navy text-white" : "bg-white"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {view === "lifetime" && !lifetimeAvailable ? (
        <p className="mt-3 text-sm text-muted">
          All-time numbers are unavailable in memory mode (no Redis configured).
        </p>
      ) : null}
      {/* key remounts tables so sort state resets per period */}
      <StatsTable
        key={`${view}-mocks`}
        title="Mock exams"
        rows={data.mockRows}
        labels={{ second: "Starts", third: "Completions", rate: "Start rate" }}
      />
      <StatsTable
        key={`${view}-decks`}
        title="Anki decks"
        rows={data.deckRows}
        labels={{ second: "Checkout intents", third: "Checkout clicks", rate: "Checkout rate" }}
      />
    </div>
  );
}
