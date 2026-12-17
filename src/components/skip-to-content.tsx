"use client";

import { usePathname } from "next/navigation";
import { civicMockPageUiLocaleForPathname } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getCivicSiteNavCopy } from "@/lib/mock-exams/civic-mock-site-nav-copy";

export function SkipToContent() {
  const pathname = usePathname() ?? "/";
  const locale = civicMockPageUiLocaleForPathname(pathname);
  const label =
    locale && locale !== "en" ? getCivicSiteNavCopy(locale).skipToContent : "Skip to content";

  return (
    <a
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#1f3a5f] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#fffaf0] focus:outline-none focus:ring-2 focus:ring-[#1f3a5f] focus:ring-offset-2"
      href="#main-content"
    >
      {label}
    </a>
  );
}