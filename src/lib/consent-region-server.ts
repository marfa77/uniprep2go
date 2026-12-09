import { cookies, headers } from "next/headers";
import {
  CONSENT_REGION_COOKIE,
  CONSENT_REGION_REQUEST_HEADER,
  parseConsentRegionMode,
  type ConsentRegionMode,
} from "./consent-region";

export async function getServerConsentRegion(): Promise<ConsentRegionMode> {
  const headerList = await headers();
  const fromRequestHeader = headerList.get(CONSENT_REGION_REQUEST_HEADER);
  if (fromRequestHeader) {
    return parseConsentRegionMode(fromRequestHeader);
  }

  const cookieStore = await cookies();
  const fromCookie = cookieStore.get(CONSENT_REGION_COOKIE)?.value;
  return parseConsentRegionMode(fromCookie);
}