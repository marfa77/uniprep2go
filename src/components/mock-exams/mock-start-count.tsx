"use client";

import { useEffect, useState } from "react";
import { civicMockStartCountLines } from "@/lib/mock-exams/civic-mock-start-count-copy";
import { mockStartCountCopy } from "@/lib/mock-exams/mock-start-count";

export function MockStartCountNote({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetch(`/api/mock-exams/start-count?slug=${encodeURIComponent(slug)}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : { count: null }))
      .then((body: { count?: number | null }) => {
        if (!cancelled && typeof body.count === "number") {
          setCount(body.count);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (count == null) {
    return null;
  }

  const civic = civicMockStartCountLines(slug, count);
  if (civic) {
    return (
      <p className="mt-4 text-sm leading-6 text-[#5f5749]" id="mock-start-count">
        {civic.main}. {civic.footnote}
      </p>
    );
  }

  return (
    <p className="mt-4 text-sm leading-6 text-[#5f5749]" id="mock-start-count">
      {mockStartCountCopy(count)}. Recent UniPrep2Go activity on this check — not an official
      exam volume.
    </p>
  );
}
