"use client";

import { useId, useMemo, useRef, useState } from "react";
import {
  formatTeamCatalogSuggestion,
  type TeamCatalogSuggestion,
} from "@/lib/teams/team-catalog-types";

type TeamExamsAutocompleteFieldProps = {
  suggestions: TeamCatalogSuggestion[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

function activeToken(value: string): string {
  const parts = value.split(",");
  return parts[parts.length - 1]?.trim() ?? "";
}

function replaceActiveToken(value: string, replacement: string): string {
  const idx = value.lastIndexOf(",");
  if (idx === -1) {
    return replacement;
  }
  const prefix = value.slice(0, idx + 1);
  const spacer = prefix.endsWith(", ") || prefix.endsWith(",") ? "" : " ";
  return `${prefix}${spacer}${replacement}`;
}

export function TeamExamsAutocompleteField({
  suggestions,
  value,
  onChange,
  disabled,
}: TeamExamsAutocompleteFieldProps) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const token = activeToken(value).toLowerCase();

  const filtered = useMemo(() => {
    if (token.length < 1) return suggestions.slice(0, 12);
    return suggestions
      .filter(
        (row) =>
          row.slug.toLowerCase().includes(token) || row.label.toLowerCase().includes(token),
      )
      .slice(0, 12);
  }, [suggestions, token]);

  function pick(row: TeamCatalogSuggestion) {
    const formatted = formatTeamCatalogSuggestion(row);
    const base = replaceActiveToken(value, formatted);
    const next = base.endsWith(",") || base.endsWith(", ") ? base : `${base}, `;
    onChange(next);
    setOpen(false);
    inputRef.current?.focus();
  }

  return (
    <div className="relative flex flex-col gap-1.5">
      <label className="flex flex-col gap-1.5" htmlFor={listId}>
        <span className="text-sm font-medium text-ink">Which exam(s)?</span>
        <span className="text-xs text-muted">Optional. Pick from the catalog or type your own — separate multiple with commas.</span>
        <input
          aria-autocomplete="list"
          aria-controls={`${listId}-listbox`}
          aria-expanded={open && filtered.length > 0}
          autoComplete="off"
          className="min-h-12 w-full rounded-lg border border-line bg-[#fffaf0] px-4 text-base focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          disabled={disabled}
          id={listId}
          name="exams"
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 150);
          }}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setOpen(true)}
          placeholder="e.g. SIE · sie-full-mock, PTCB · ptcb-pharmacy-technician-mock"
          ref={inputRef}
          role="combobox"
          type="text"
          value={value}
        />
      </label>
      {open && filtered.length > 0 ? (
        <ul
          className="absolute top-full z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-line bg-[#fffaf0] py-1 shadow-md"
          id={`${listId}-listbox`}
          role="listbox"
        >
          {filtered.map((row) => (
            <li key={`${row.kind}:${row.slug}`} role="presentation">
              <button
                className="w-full px-3 py-2 text-left text-sm hover:bg-navy/10"
                onMouseDown={(event) => {
                  event.preventDefault();
                  pick(row);
                }}
                role="option"
                type="button"
              >
                <span className="font-medium text-ink">{row.label}</span>
                <span className="text-muted"> · {row.slug}</span>
                <span className="ml-1 text-xs uppercase text-muted">({row.kind})</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}