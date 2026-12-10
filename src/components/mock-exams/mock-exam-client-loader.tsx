"use client";

import dynamic from "next/dynamic";
import type { MockExamClientProps } from "@/components/mock-exams/mock-exam-client";

const MockExamClient = dynamic(
  () => import("@/components/mock-exams/mock-exam-client").then((mod) => mod.MockExamClient),
  {
    loading: () => (
      <div
        aria-busy="true"
        aria-label="Loading practice test"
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
    ),
  },
);

export function MockExamClientLoader(props: MockExamClientProps) {
  return <MockExamClient {...props} />;
}