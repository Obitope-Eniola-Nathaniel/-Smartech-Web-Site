import Image from "next/image";
import Link from "next/link";
import type { Category } from "../../../content/catalogue";

export function CategoryCard({ category, heading: Heading = "h3" }: { category: Category; heading?: "h2" | "h3" }) {
  return (
    <li className="relative flex flex-col overflow-hidden rounded-card border border-border bg-white transition-colors hover:border-blue-700">
      {category.image && (
        <div className="relative aspect-square bg-grey-50">
          <Image src={category.image} alt={category.alt!} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Heading className="h3">
          <Link href={`/products/${category.slug}`} className="after:absolute after:inset-0">
            {category.name}
          </Link>
        </Heading>
        <p className="mt-1.5 flex-1 text-sm text-muted">{category.summary}</p>
        <p className="text-link mt-3" aria-hidden="true">
          View →
        </p>
      </div>
    </li>
  );
}
