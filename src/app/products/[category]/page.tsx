import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { previewUnapproved } from "../../../../content/business";
import { categories, getCategory, itemsIn } from "../../../../content/catalogue";
import { products } from "../../../../content/products";
import { FactoryVideo } from "../../../components/catalogue/FactoryVideo";
import { ItemGallery } from "../../../components/catalogue/ItemGallery";
import { CtaBand } from "../../../components/ui/CtaBand";
import { PageHeader } from "../../../components/ui/PageHeader";
import { publishedProducts } from "../../../lib/catalogue";
import { enquiryHref } from "../../../lib/enquiry";
import { pageMetadata } from "../../../lib/seo";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle ?? `${c.name} in Ikorodu, Lagos`, description: `${c.summary} Ask SMARTTECHLICS in Ikorodu for options and a quote.`, path: `/products/${c.slug}` });
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const items = itemsIn(category.slug);
  const listed = publishedProducts(products, previewUnapproved).filter((p) => p.category === category.slug);
  const related = categories.filter((c) => c.group === category.group && c.slug !== category.slug);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Products", href: "/products" },
          { label: category.name, href: `/products/${category.slug}` },
        ]}
        title={category.name}
      >
        {category.summary}
      </PageHeader>

      <div className={`container-page section grid gap-10 lg:gap-16 ${category.image ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
        <div className="max-w-2xl">
          <p className="text-lg">{category.description}</p>
          <h2 className="h3 mt-8">Common uses</h2>
          <ul className="mt-3 border-t border-border">
            {category.uses.map((u) => (
              <li key={u} className="border-b border-border py-3">
                {u}
              </li>
            ))}
          </ul>
          <h2 className="h3 mt-8">Tell us this for an accurate quote</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
            {category.askUs.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <Link href={enquiryHref(category.name)} className="btn btn-primary mt-8 max-sm:w-full">
            Request a Quote
          </Link>
        </div>
        {category.image && (
          <figure className="max-lg:order-first">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card lg:aspect-square">
              <Image src={category.image} alt={category.alt!} fill sizes="(min-width: 1024px) 500px, 100vw" loading="eager" fetchPriority="high" className="object-cover" />
            </div>
            {category.illustrative && <figcaption className="mt-2 text-xs text-muted">Illustrative image, not a specific model or a company installation</figcaption>}
          </figure>
        )}
      </div>

      {listed.length > 0 && (
        <section aria-labelledby="models-title" className="section border-t border-border">
          <div className="container-page">
            <h2 id="models-title" className="h2">
              Models
            </h2>
            <ul className="mt-6 border-t border-border">
              {listed.map((p) => (
                <li key={p.slug} className="relative flex flex-col gap-1 border-b border-border py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="h3">
                      <Link href={`/products/${category.slug}/${p.slug}`} className="after:absolute after:inset-0 hover:underline">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted">{p.summary}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-blue-700">{p.price ? `₦${p.price.toLocaleString("en-NG")}` : "Request a Quote"}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {items.length > 0 && (
        <section aria-labelledby="examples-title" className="section bg-grey-50">
          <div className="container-page">
            <h2 id="examples-title" className="h2">
              Examples from our range
            </h2>
            <p className="mt-3 max-w-2xl text-muted">Quote the reference when you enquire. We will confirm the model, specification, price and availability.</p>
            <ItemGallery items={items} topic={category.name} />
          </div>
        </section>
      )}

      {previewUnapproved && category.slug === "solar-generators" && <FactoryVideo />}

      {related.length > 0 && (
        <nav aria-labelledby="related-title" className="container-page py-12">
          <h2 id="related-title" className="h3">
            Related categories
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {related.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="text-link inline-block py-1">
                  {c.name} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <CtaBand title="Not sure which option fits?" topic={category.name} />
    </>
  );
}
