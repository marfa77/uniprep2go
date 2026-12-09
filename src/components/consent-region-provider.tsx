"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ConsentRegionMode } from "@/lib/consent-region";
import { readConsentRegionFromDom } from "@/lib/consent-region-client";

const ConsentRegionContext = createContext<ConsentRegionMode | null>(null);

export function ConsentRegionProvider({
  region,
  children,
}: {
  region: ConsentRegionMode;
  children: ReactNode;
}) {
  return <ConsentRegionContext.Provider value={region}>{children}</ConsentRegionContext.Provider>;
}

export function useConsentRegionMode(): ConsentRegionMode {
  const fromContext = useContext(ConsentRegionContext);
  if (fromContext) {
    return fromContext;
  }
  return readConsentRegionFromDom();
}