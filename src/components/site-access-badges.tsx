"use client";

import { useCallback, useEffect, useState } from "react";
import {
  PRODUCT_ACCESS_REFRESH_EVENT,
  bankPassBadgeLabel,
  fetchClientProductAccess,
  mockPassBadgeLabel,
} from "@/lib/mock-exams/client-access";
import { cx } from "@/lib/ui-button-classes";

const badgeClass =
  "inline-flex items-center rounded-full border border-[#1f3d28]/25 bg-[#1f3d28]/[0.08] px-2.5 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#1f3d28]";

type SiteAccessBadgesProps = {
  className?: string;
  /** Mobile drawer uses a vertical stack. */
  layout?: "inline" | "stack";
};

export function SiteAccessBadges({ className, layout = "inline" }: SiteAccessBadgesProps) {
  const [labels, setLabels] = useState<string[]>([]);

  const refresh = useCallback(async () => {
    const access = await fetchClientProductAccess(true);
    const next = [mockPassBadgeLabel(access), bankPassBadgeLabel(access)].filter(
      (label): label is string => Boolean(label),
    );
    setLabels(next);
  }, []);

  useEffect(() => {
    void refresh();
    window.addEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
    return () => window.removeEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
  }, [refresh]);

  if (labels.length === 0) return null;

  return (
    <a
      aria-label={labels.join(", ")}
      className={cx(
        layout === "stack" ? "flex flex-col items-stretch gap-2" : "flex flex-wrap items-center gap-2",
        className,
      )}
      href="/mock-exams"
      title="Your active passes"
    >
      {labels.map((label) => (
        <span className={badgeClass} key={label}>
          {label}
        </span>
      ))}
    </a>
  );
}