import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { getCategory } from "../../../content/catalogue";
import type { Solution } from "../../../content/solutions";
import { enquiryHref } from "../../lib/enquiry";
import { CtaBand } from "../ui/CtaBand";
import { PageHeader } from "../ui/PageHeader";

export function SolutionPage({ solution, image, alt, caption }: { solution: Solution; image: StaticImageData; alt: string; caption: string }) {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Solutions", href: "/solutions" },
          { label: solution.name, href: `/solutions/${solution.slug}` },
        ]}
        title={solution.title}
      >
        {solution.intro}
      </PageHeader>
      <figure className="container-page pt-10">
        <Image src={image} alt={alt} sizes="(min-width: 1264px) 1200px, 100vw" priority className="aspect-[4/3] w-full rounded-card object-cover object-[center_25%] md:aspect-[2/1]" />
        <figcaption className="mt-2 text-xs text-muted">{caption}</figcaption>
      </figure>
      <div className="container-page section grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <section aria-labelledby="needs-title">
          <h2 id="needs-title" className="h2">
            What we can help with
          </h2>
          <dl className="mt-6 border-t border-border">
            {solution.needs.map(([situation, help]) => (
              <div key={situation} className="border-b border-border py-5 md:grid md:grid-cols-2 md:gap-6">
                <dt className="font-heading font-semibold">{situation}</dt>
                <dd className="mt-1 text-muted md:mt-0">{help}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted">What a system can run, and for how long, depends on its size, your usage, the weather and site conditions.</p>
        </section>
        <aside className="h-fit border border-border bg-grey-50 p-6">
          <h2 className="h3">Equipment to consider</h2>
          <ul className="mt-3">
            {solution.categories.map((slug) => (
              <li key={slug}>
                <Link href={`/products/${slug}`} className="text-link inline-block py-1.5">
                  {getCategory(slug)!.name} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={enquiryHref("A complete solar system")} className="btn btn-primary mt-5 w-full">
            Request a Quote
          </Link>
        </aside>
      </div>
      <CtaBand title="Start with what matters most to you." topic="A complete solar system" />
    </>
  );
}
