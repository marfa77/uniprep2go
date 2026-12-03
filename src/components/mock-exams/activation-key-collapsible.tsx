"use client";

import type { ReactNode } from "react";

type ActivationKeyCollapsibleProps = {
  id: string;
  children: ReactNode;
};

/** Small “Have a key?” affordance — keeps redeem UI out of the primary checkout funnel. */
export function ActivationKeyCollapsible({ id, children }: ActivationKeyCollapsibleProps) {
  return (
    <details className="group">
      <summary className="cursor-pointer list-none text-sm font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-4 hover:decoration-[#1f3a5f] [&::-webkit-details-marker]:hidden">
        Have a key?
      </summary>
      <div className="mt-3" id={id}>
        {children}
      </div>
    </details>
  );
}