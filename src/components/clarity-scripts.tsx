import { ClarityScriptsClient } from "@/components/clarity-scripts-client";
import { getServerConsentRegion } from "@/lib/consent-region-server";

/** Loads Microsoft Clarity once (skipped on /admin). Consent defaults follow visitor region. */
export async function ClarityScripts() {
  const region = await getServerConsentRegion();
  return <ClarityScriptsClient region={region} />;
}