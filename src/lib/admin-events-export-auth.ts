import { ADMIN_COOKIE_NAME, getAdminPassword, verifyAdminToken } from "./admin-auth";

export function getEventsExportToken(): string | null {
  const token = process.env.EVENTS_EXPORT_TOKEN?.trim();
  return token && token.length > 0 ? token : null;
}

function adminSessionFromCookieHeader(cookieHeader: string | null): string | undefined {
  if (!cookieHeader) return undefined;
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_COOKIE_NAME}=`));
  if (!match) return undefined;
  return decodeURIComponent(match.slice(ADMIN_COOKIE_NAME.length + 1));
}

export async function authorizeEventsExport(request: Request): Promise<boolean> {
  const exportToken = getEventsExportToken();
  if (exportToken) {
    const header = request.headers.get("authorization")?.trim();
    if (header === `Bearer ${exportToken}`) return true;
  }

  const password = getAdminPassword();
  if (!password) return false;

  const session = adminSessionFromCookieHeader(request.headers.get("cookie"));
  return verifyAdminToken(session, password);
}