"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import type { MockExamClientProps } from "@/components/mock-exams/mock-exam-client";
import { civicMockRunnerUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import { getCivicSiteNavCopy } from "@/lib/mock-exams/civic-mock-site-nav-copy";

function LoadingShell({ ariaLabel }: { ariaLabel: string }) {
  return (
    <div
      aria-busy="true"
      aria-label={ariaLabel}
      className="mt-6 rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-5 sm:p-6"
      role="status"
    >
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-2/3 max-w-xs rounded bg-[#18140f]/10" />
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="h-14 rounded-xl bg-[#18140f]/5" />
          <div className="h-14 rounded-xl bg-[#18140f]/5" />
          <div className="h-14 rounded-xl bg-[#18140f]/5" />
        </div>
        <div className="h-12 max-w-md rounded-full bg-[#18140f]/10" />
      </div>
    </div>
  );
}

export function MockExamClientLoader(props: MockExamClientProps) {
  const locale = civicMockRunnerUiLocale(props.config.slug);
  const loadingLabel =
    locale && locale !== "en"
      ? getCivicSiteNavCopy(locale).loadingPracticeTest
      : "Loading practice test";

  const MockExamClient = useMemo(
    () =>
      dynamic(
        () => import("@/components/mock-exams/mock-exam-client").then((mod) => mod.MockExamClient),
        {
          loading: () => <LoadingShell ariaLabel={loadingLabel} />,
        },
      ),
    [loadingLabel],
  );

  return <MockExamClient {...props} />;
}