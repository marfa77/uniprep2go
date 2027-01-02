"use client";

import { useCallback, useEffect, useState } from "react";
import {
  PRODUCT_ACCESS_REFRESH_EVENT,
  fetchClientProductAccess,
} from "@/lib/mock-exams/client-access";
import { siteHeaderBadgeLabels } from "@/lib/dubai-rera/site-header-access";
import { cx } from "@/lib/ui-button-classes";

const badgeClassPremium =
  "inline-flex items-center rounded-full border border-[#c9a962]/35 bg-[#141a22] px-2.5 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#e8d49a]";

type DubaiReraAccessBadgesProps = {
  className?: string;
  layout?: "inline" | "stack";
  examSlug?: string | null;
  initialLabels?: string[];
};

export function DubaiReraAccessBadges({
  className,
  layout = "inline",
  examSlug,
  initialLabels,
}: DubaiReraAccessBadgesProps) {
  const [labels, setLabels] = useState<string[]>(initialLabels ?? []);

  const refresh = useCallback(async () => {
    const access = await fetchClientProductAccess(true, examSlug ?? undefined);
    setLabels(siteHeaderBadgeLabels(access, { examSlug }));
  }, [examSlug]);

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
        <span className={badgeClassPremium} key={label}>
          {label}
        </span>
      ))}
    </a>
  );
}