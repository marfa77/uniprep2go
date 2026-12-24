"use client";

import { MockExamClient, type MockExamClientProps } from "@/components/mock-exams/mock-exam-client";

/**
 * Loaded with the page on purpose. Behind `next/dynamic` the server-rendered start card was visible
 * at once but stayed dead for about ten seconds, because React hydrated that boundary last.
 */
export function MockExamClientLoader(props: MockExamClientProps) {
  return <MockExamClient {...props} />;
}
