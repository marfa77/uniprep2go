"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  browserStorage,
  freeAttemptInProgress,
  readFreeAttempt,
} from "@/lib/mock-exams/free-attempt";
import { btnPrimary } from "@/lib/ui-button-classes";

export const HOME_RESUME_FREE_PRACTICE_LABEL = "Resume free practice";

export function homeResumeFreePracticeHref(
  record: ReturnType<typeof readFreeAttempt>,
): string | null {
  if (!record || !freeAttemptInProgress(record, record.slug)) {
    return null;
  }
  return `/mock-exams/${record.slug}`;
}

/** Surfaces the same label and mock URL as PracticeStart when a free diagnostic is in progress. */
export function HomeResumeFreePractice() {
  const [href, setHref] = useState<string | null>(null);

  const sync = useCallback(() => {
    setHref(homeResumeFreePracticeHref(readFreeAttempt(browserStorage())));
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("focus", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("focus", sync);
    };
  }, [sync]);

  if (!href) {
    return null;
  }

  return (
    <div className="mb-6" id="home-resume-free-practice">
      <Link
        className={`${btnPrimary} inline-flex min-h-[52px] w-full items-center justify-center sm:w-auto`}
        href={href}
      >
        {HOME_RESUME_FREE_PRACTICE_LABEL}
      </Link>
    </div>
  );
}