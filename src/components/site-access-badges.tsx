"use client";

import { useCallback, useEffect, useState } from "react";
import {
  PRODUCT_ACCESS_REFRESH_EVENT,
  bankPassBadgeLabel,
  fetchClientProductAccess,
  mockPassBadgeLabel,
} from "@/lib/mock-exams/client-access";
import { siteHeaderBadgeLabels } from "@/lib/site-header-access";
import { cx } from "@/lib/ui-button-classes";

const badgeClassDefault =
  "inline-flex items-center rounded-full border border-[#1f3d28]/25 bg-[#1f3d28]/[0.08] px-2.5 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#1f3d28]";
const badgeClassPremium =
  "inline-flex items-center rounded-full border border-[#c9a962]/35 bg-[#141a22] px-2.5 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[#e8d49a]";

type SiteAccessBadgesProps = {
  className?: string;
  /** Mobile drawer uses a vertical stack. */
  layout?: "inline" | "stack";
  examSlug?: string | null;
  initialLabels?: string[];
  premiumDark?: boolean;
};

export function SiteAccessBadges({
  className,
  layout = "inline",
  examSlug,
  initialLabels,
  premiumDark = false,
}: SiteAccessBadgesProps) {
  const badgeClass = premiumDark ? badgeClassPremium : badgeClassDefault;
  const [labels, setLabels] = useState<string[]>(initialLabels ?? []);

  const refresh = useCallback(async () => {
    if (premiumDark || examSlug) {
      const access = await fetchClientProductAccess(true, examSlug ?? undefined);
      setLabels(siteHeaderBadgeLabels(access, { examSlug }));
      return;
    }
    const access = await fetchClientProductAccess(true);
    const next = [mockPassBadgeLabel(access), bankPassBadgeLabel(access)].filter(
      (label): label is string => Boolean(label),
    );
    setLabels(next);
  }, [examSlug, premiumDark]);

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