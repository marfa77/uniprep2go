"use client";

import { useEffect } from "react";
import { bootstrapClientAttribution } from "@/lib/attribution-client";
import { syncClarityUrlCampaignTags } from "@/lib/clarity";

/** Captures gclid / utm_* on first paint before section observers fire. */
export function AttributionBootstrap() {
  useEffect(() => {
    bootstrapClientAttribution();
    syncClarityUrlCampaignTags();
  }, []);

  return null;
}