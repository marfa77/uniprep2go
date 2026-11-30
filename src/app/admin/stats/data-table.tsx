"use client";

import { useState, type ReactNode } from "react";
import { sortByColumn, type SortDirection } from "@/lib/admin-stats-shared";

export type Column<T> = {
  key: string;
  label: string;
  get: (row: T) => number | string | null;
  render?: (row: T) => ReactNode;
  /** Text columns are left-aligned. */
  text?: boolean;
};

type Sort = { key: string; direction: SortDirection };

export function DataTable<T>({
  title,
  note,
  rows,
  columns,
  rowKey,
  isZero,
  footer,
  defaultKey,
}: {
  title: string;
  note?: ReactNode;
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  isZero: (row: T) => boolean;
  /** Optional totals cells, one per column (same order). */
  footer?: ReactNode[];
  /** Defaults to the first numeric column. */
  defaultKey?: string;
}) {
  const initial = defaultKey ?? columns.find((c) => !c.text)?.key ?? columns[0].key;
  const [sort, setSort] = useState<Sort>({ key: initial, direction: "desc" });
  const column = columns.find((c) => c.key === sort.key) ?? columns[0];
  const sorted = sortByColumn(rows, column.get, sort.direction, isZero, (a, b) =>
    String(columns[0].get(a) ?? "").localeCompare(String(columns[0].get(b) ?? "")),
  );

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">{title}</h2>
      {note ? <p className="mt-1 text-xs text-muted">{note}</p> : null}
      <div className="mt-2 overflow-x-auto border border-line bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              {columns.map((c) => (
                <th key={c.key} className={`px-3 py-2 ${c.text ? "" : "text-right"}`}>
                  <button type="button" onClick={() => setSort(
                      sort.key === c.key
                        ? { key: c.key, direction: sort.direction === "desc" ? "asc" : "desc" }
                        : { key: c.key, direction: "desc" },
                    )}>
                    {c.label}
                    {sort.key === c.key ? (sort.direction === "desc" ? " ▼" : " ▲") : ""}
                  </button>
                </th>
              ))}
            </tr>
            {footer ? (
              <tr className="border-b border-line bg-paper font-semibold">
                {footer.map((cell, i) => (
                  <td key={columns[i].key} className={`px-3 py-2 ${columns[i].text ? "" : "text-right"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ) : null}
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={rowKey(row)} className="border-b border-line last:border-0">
                {columns.map((c) => (
                  <td key={c.key} className={`px-3 py-2 ${c.text ? "" : "text-right"}`}>
                    {c.render ? c.render(row) : (c.get(row) ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
            {sorted.length === 0 ? (
              <tr>
                <td className="px-3 py-4 text-muted" colSpan={columns.length}>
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
