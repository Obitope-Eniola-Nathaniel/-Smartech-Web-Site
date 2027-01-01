import Link from "next/link";
import { baseUrl } from "../../../content/business";
import { JsonLd } from "./JsonLd";

export type Crumb = { label: string; href: string };

/** Breadcrumb, page title and introduction. `crumbs` excludes Home and ends with the current page. */
export function PageHeader({ crumbs, title, children }: { crumbs: Crumb[]; title: string; children?: React.ReactNode }) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <div className="border-b border-border bg-grey-50">
      <div className="container-page pb-10 pt-5 lg:pb-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-x-2">
                {i === trail.length - 1 ? (
                  <span aria-current="page">{c.label}</span>
                ) : (
                  <>
                    <Link href={c.href} className="py-1 hover:text-blue-700 hover:underline">
                      {c.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-6 max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight lg:text-[2.75rem]">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-muted">{children}</p>}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: new URL(c.href, baseUrl).toString() })),
        }}
      />
    </div>
  );
}
