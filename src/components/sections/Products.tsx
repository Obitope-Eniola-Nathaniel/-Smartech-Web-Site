import Image from "next/image";
import { coreCategories, moreCategories, otherCategories, type Category } from "../../../content/products";
import { SectionHeading } from "../ui/SectionHeading";

function Ask({ topic }: { topic: string }) {
  return (
    <a href="#quote" data-topic={topic} className="text-link after:absolute after:inset-0">
      Enquire<span className="sr-only"> about {topic}</span>
      <span aria-hidden="true">{" →"}</span>
    </a>
  );
}

function Card({ category, frame }: { category: Category; frame: string }) {
  return (
    <li className="relative flex flex-col border border-border bg-white transition-colors hover:border-blue-700 rounded-card overflow-hidden">
      <div className={`relative bg-grey-50 ${frame}`}>
        <Image src={category.image} alt={category.alt} fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="h3">{category.name}</h3>
        <p className="mt-1.5 flex-1 text-sm text-muted">{category.summary}</p>
        <p className="mt-3">
          <Ask topic={category.name} />
        </p>
      </div>
    </li>
  );
}

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Explore our solutions" title="Everything you need to stay powered." id="products-title" />

        <ul className="mt-10 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {coreCategories.map((c) => (
            <Card key={c.slug} category={c} frame="aspect-square" />
          ))}
        </ul>

        <h3 className="h3 mt-14">More from our range</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3 lg:gap-6">
          {moreCategories.map((c) => (
            <Card key={c.slug} category={c} frame="aspect-[4/3]" />
          ))}
        </ul>

        <ul className="mt-8 grid border-t border-border sm:grid-cols-3 sm:gap-6">
          {otherCategories.map((name) => (
            <li key={name} className="relative flex items-center justify-between gap-3 border-b border-border py-4 sm:flex-col sm:items-start sm:gap-1">
              <span className="font-medium">{name}</span>
              <Ask topic={name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
