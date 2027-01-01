import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { baseUrl, previewUnapproved } from "../../../../../content/business";
import { getCategory } from "../../../../../content/catalogue";
import { products } from "../../../../../content/products";
import { CtaBand } from "../../../../components/ui/CtaBand";
import { JsonLd } from "../../../../components/ui/JsonLd";
import { PageHeader } from "../../../../components/ui/PageHeader";
import { publishedProducts } from "../../../../lib/catalogue";
import { enquiryHref } from "../../../../lib/enquiry";
import { pageMetadata } from "../../../../lib/seo";

type Props = { params: Promise<{ category: string; product: string }> };

const published = publishedProducts(products, previewUnapproved);
const find = async (params: Props["params"]) => {
  const { category, product } = await params;
  return published.find((p) => p.category === category && p.slug === product);
};

export const dynamicParams = false;
export const generateStaticParams = () => published.map((p) => ({ category: p.category, product: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return p ? pageMetadata({ title: p.name, description: p.summary, path: `/products/${p.category}/${p.slug}` }) : {};
}

function List({ title, values }: { title: string; values?: string[] }) {
  if (!values?.length) return null;
  return (
    <div>
      <h2 className="h3">{title}</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
        {values.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProductPage({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const category = getCategory(p.category)!;
  const related = published.filter((o) => o.category === p.category && o.slug !== p.slug);
  // Facts the owner has not confirmed are simply absent from the table.
  const facts: [string, string][] = [
    ...(p.brand ? [["Brand", p.brand] as [string, string]] : []),
    ...(p.specs ?? []),
    ...(p.warranty ? [["Warranty", p.warranty] as [string, string]] : []),
    ...(p.availability ? [["Availability", p.availability] as [string, string]] : []),
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Products", href: "/products" },
          { label: category.name, href: `/products/${category.slug}` },
          { label: p.name, href: `/products/${category.slug}/${p.slug}` },
        ]}
        title={p.name}
      >
        {p.summary}
      </PageHeader>
      {!p.verified && (
        <p className="container-page mt-6 text-sm font-semibold text-blue-700">Draft: visible in local preview only, awaiting the owner’s confirmation.</p>
      )}
      <div className="container-page section grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          {p.images.map((i) => i.src && (
            <figure key={i.alt}>
              <div className="relative aspect-square border border-border">
                <Image src={i.src} alt={i.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
              {i.illustrative && <figcaption className="mt-2 text-xs text-muted">Illustrative image</figcaption>}
            </figure>
          ))}
        </div>
        <div className="space-y-8">
          <div>
            <p className="font-heading text-xl font-semibold text-blue-700">{p.price ? `₦${p.price.toLocaleString("en-NG")}` : "Price on request"}</p>
            <p className="mt-3">{p.description}</p>
            <Link href={enquiryHref(category.name, p.slug)} className="btn btn-primary mt-6 max-sm:w-full">
              Request a Quote
            </Link>
          </div>
          {facts.length > 0 && (
            <div>
              <h2 className="h3">Specifications</h2>
              <dl className="mt-3 border-t border-border">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 border-b border-border py-2.5">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <List title="Applications" values={p.applications} />
          <List title="Features" values={p.features} />
        </div>
      </div>
      {related.length > 0 && (
        <nav aria-labelledby="related-title" className="container-page pb-12">
          <h2 id="related-title" className="h3">
            Related products
          </h2>
          <ul className="mt-3">
            {related.map((o) => (
              <li key={o.slug}>
                <Link href={`/products/${o.category}/${o.slug}`} className="text-link inline-block py-1">
                  {o.name} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <CtaBand title="Want help choosing?" topic={category.name} />
      {p.verified && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.summary, category: category.name, url: new URL(`/products/${p.category}/${p.slug}`, baseUrl).toString(), ...(p.brand && { brand: { "@type": "Brand", name: p.brand } }) }} />
      )}
    </>
  );
}
