"use client";

import { useId, useMemo, useRef, useState } from "react";
import type { TeamCatalogSuggestion } from "@/lib/teams/team-catalog-types";
import { teamCatalogDisplayLabel } from "@/lib/teams/team-catalog-types";

type TeamExamsAutocompleteFieldProps = {
  suggestions: TeamCatalogSuggestion[];
  displayValue: string;
  onDisplayChange: (value: string) => void;
  selectedSlugs: string[];
  onSelectedSlugsChange: (slugs: string[]) => void;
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
  displayValue,
  onDisplayChange,
  selectedSlugs,
  onSelectedSlugsChange,
  disabled,
}: TeamExamsAutocompleteFieldProps) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const token = activeToken(displayValue).toLowerCase();

  const filtered = useMemo(() => {
    const base =
      token.length < 1
        ? suggestions
        : suggestions.filter((row) => row.label.toLowerCase().includes(token));
    return base.slice(0, 12);
  }, [suggestions, token]);

  function pick(row: TeamCatalogSuggestion) {
    const human = teamCatalogDisplayLabel(row);
    const base = replaceActiveToken(displayValue, human);
    const nextDisplay = base.endsWith(",") || base.endsWith(", ") ? base : `${base}, `;
    onDisplayChange(nextDisplay);
    if (!selectedSlugs.includes(row.slug)) {
      onSelectedSlugsChange([...selectedSlugs, row.slug]);
    }
    setOpen(false);
    inputRef.current?.focus();
  }

  return (
    <div className="relative flex flex-col gap-1.5">
      <label className="flex flex-col gap-1.5" htmlFor={listId}>
        <span className="text-sm font-medium text-ink">Which exam(s)?</span>
        <span className="text-xs text-muted">
          Optional. Pick from the catalog or type your own — separate multiple with commas.
        </span>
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
          onChange={(event) => onDisplayChange(event.target.value)}
          onFocus={() => setOpen(true)}
          placeholder="e.g. SIE, PTCB / PTCE Mock, FRM Part I"
          ref={inputRef}
          role="combobox"
          type="text"
          value={displayValue}
        />
      </label>
      {selectedSlugs.map((slug) => (
        <input key={slug} name="examSlug" type="hidden" value={slug} />
      ))}
      {open && filtered.length > 0 ? (
        <ul
          className="absolute top-full z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-line bg-[#fffaf0] py-1 shadow-md"
          id={`${listId}-listbox`}
          role="listbox"
        >
          {filtered.map((row) => (
            <li key={row.slug} role="presentation">
              <button
                className="flex w-full flex-col gap-0.5 px-3 py-2.5 text-left hover:bg-navy/10"
                onMouseDown={(event) => {
                  event.preventDefault();
                  pick(row);
                }}
                role="option"
                type="button"
              >
                <span className="text-sm font-medium text-ink">{row.label}</span>
                <span className="text-xs text-muted">{row.productLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}