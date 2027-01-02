"use client";

import { useCallback, useEffect, useState } from "react";
import type { ExamPassAccessUi } from "@/components/checkout/exam-pass-access-cta";
import {
  PRODUCT_ACCESS_REFRESH_EVENT,
  fetchClientProductAccess,
} from "@/lib/mock-exams/client-access";

/** SSR snapshot + client refresh so paid users never keep seeing buy CTAs after access loads. */
export function useExamPassAccessUi(
  examSlug: string | undefined,
  initial?: ExamPassAccessUi | null,
): ExamPassAccessUi {
  const [access, setAccess] = useState<ExamPassAccessUi>(() => initial ?? {});

  const refresh = useCallback(async () => {
    if (!examSlug) return;
    const snapshot = await fetchClientProductAccess(true, examSlug);
    setAccess({ examPassActive: snapshot.examPassUnlocked });
  }, [examSlug]);

  useEffect(() => {
    if (initial?.examPassActive) {
      setAccess({ examPassActive: true });
    }
  }, [initial?.examPassActive]);

  useEffect(() => {
    if (!examSlug) return;
    void refresh();
    window.addEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
    return () => window.removeEventListener(PRODUCT_ACCESS_REFRESH_EVENT, refresh);
  }, [examSlug, refresh]);

  return access.examPassActive ? { examPassActive: true } : access;
}