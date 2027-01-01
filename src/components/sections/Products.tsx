import Link from "next/link";
import { categories, featuredSlugs } from "../../../content/catalogue";
import { CategoryCard } from "../ui/CategoryCard";
import { SectionHeading } from "../ui/SectionHeading";

// A card appears only once its picture is approved; until then the category is named in the line below.
const featured = categories.filter((c) => featuredSlugs.includes(c.slug) && c.image);
const alsoLinked = [...featuredSlugs.filter((s) => !featured.some((c) => c.slug === s)), "street-lights", "floodlights", "electrical"];

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Explore our solutions" title="Everything you need to stay powered." id="products-title" />
        <ul className={`mt-10 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:gap-6 ${featured.length === 4 ? "lg:grid-cols-4" : "md:grid-cols-3"}`}>
          {featured.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">Pictures are illustrative.</p>
        <div className="mt-8 flex flex-col gap-5 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-muted">
            Also available:{" "}
            {categories
              .filter((c) => alsoLinked.includes(c.slug))
              .map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && ", "}
                  <Link href={`/products/${c.slug}`} className="font-medium text-blue-700 underline underline-offset-4">
                    {c.name.toLowerCase()}
                  </Link>
                </span>
              ))}{" "}
            and more.
          </p>
          <Link href="/products" className="btn btn-outline shrink-0">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
