"use client";

import { useEffect, useState } from "react";
import { btnFocus, btnPrimarySm, cx } from "@/lib/ui-button-classes";
import {
  PRODUCT_ACCESS_REFRESH_EVENT,
  fetchClientProductAccess,
  mockPassIsActive,
} from "@/lib/mock-exams/client-access";

function labelForAccess(examPassUnlocked: boolean, mockPassActive: boolean) {
  return examPassUnlocked || mockPassActive ? "Start full mock" : "Start free test";
}

export function PracticeHeaderStartLink({
  mockSlug,
  initialExamPassActive,
}: {
  mockSlug: string;
  initialExamPassActive: boolean;
}) {
  const [label, setLabel] = useState(
    labelForAccess(initialExamPassActive, false),
  );

  useEffect(() => {
    let cancelled = false;
    async function sync() {
      const access = await fetchClientProductAccess(true, mockSlug);
      if (cancelled) return;
      setLabel(
        labelForAccess(access.examPassUnlocked, mockPassIsActive(access)),
      );
    }
    void sync();
    window.addEventListener(PRODUCT_ACCESS_REFRESH_EVENT, sync);
    return () => {
      cancelled = true;
      window.removeEventListener(PRODUCT_ACCESS_REFRESH_EVENT, sync);
    };
  }, [mockSlug]);

  return (
    <a className={cx(btnPrimarySm, "max-[360px]:hidden")} href="#start-mock">
      {label}
    </a>
  );
}