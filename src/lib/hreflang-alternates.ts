/**
 * Next.js `alternates.languages` with `x-default` for pages that declare hreflang.
 */
export function hreflangAlternates(
  locale: string,
  pathname: string,
): Record<string, string> {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return {
    [locale]: path,
    "x-default": path,
  };
}