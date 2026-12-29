import { absoluteUrl } from "./site";

export type Crumb = { name: string; path: string };

/** One list feeds both the JSON-LD and the visible trail (see BreadcrumbTrail), so they cannot drift apart. */
export function buildBreadcrumbList(pagePath: string, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList" as const,
    "@id": `${absoluteUrl(pagePath)}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export type BreadcrumbList = ReturnType<typeof buildBreadcrumbList>;
