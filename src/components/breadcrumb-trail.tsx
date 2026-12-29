import Link from "next/link";
import type { BreadcrumbList } from "@/lib/breadcrumbs";

/** Visible trail drawn from the page's own BreadcrumbList markup. */
export function BreadcrumbTrail({
  list,
  pageUrl,
  label = "Breadcrumb",
  className = "text-sm text-[#5f5749]",
}: {
  list: BreadcrumbList;
  /** Address of the current page: its crumb is plain text, not a link. */
  pageUrl: string;
  label?: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {list.itemListElement.map((crumb, index) => (
          <li className="flex items-center gap-x-2" key={crumb.item}>
            {index > 0 ? <span aria-hidden>/</span> : null}
            {crumb.item === pageUrl ? (
              <span aria-current="page" className="text-[#18140f]">{crumb.name}</span>
            ) : (
              <Link
                className="font-medium text-[#1f3a5f] underline-offset-4 hover:underline"
                href={crumb.item.replace(/^https?:\/\/[^/]+/, "") || "/"}
              >
                {crumb.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
