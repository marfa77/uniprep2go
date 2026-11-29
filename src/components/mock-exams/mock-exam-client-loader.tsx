"use client";

import { MockExamClient, type MockExamClientProps } from "@/components/mock-exams/mock-exam-client";

export function MockExamClientLoader(props: MockExamClientProps) {
  return <MockExamClient {...props} />;
}
