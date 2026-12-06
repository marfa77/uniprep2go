"use client";

import { useEffect } from "react";
import { bootstrapClientAttribution } from "@/lib/attribution-client";

/** Captures gclid / utm_* on first paint before section observers fire. */
export function AttributionBootstrap() {
  useEffect(() => {
    bootstrapClientAttribution();
  }, []);

  return null;
}