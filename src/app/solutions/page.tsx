import Image from "next/image";
import Link from "next/link";
import home from "../../../public/images/services/installation.webp";
import work from "../../../public/images/lifestyle/equipment-room.webp";
import { solutions } from "../../../content/solutions";
import { CtaBand } from "../../components/ui/CtaBand";
import { PageHeader } from "../../components/ui/PageHeader";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Solar Solutions for Homes and Businesses",
  description: "Residential and commercial solar energy solutions from SMARTTECHLICS in Ikorodu, Lagos.",
  path: "/solutions",
});

export default function SolutionsPage() {
  const images = { residential: home, commercial: work };
  return (
    <>
      <PageHeader crumbs={[{ label: "Solutions", href: "/solutions" }]} title="Solar solutions for the way you use power">
        A home and a business lose different things when the electricity goes. Start with the one that describes you.
      </PageHeader>
      <div className="container-page section grid gap-10 md:grid-cols-2 lg:gap-16">
        {solutions.map((s) => (
          <article key={s.slug} className="relative">
            <Image src={images[s.slug]} alt="" sizes="(min-width: 768px) 570px, 100vw" className="aspect-[4/3] w-full rounded-card object-cover" />
            <h2 className="h2 mt-6">
              <Link href={`/solutions/${s.slug}`} className="after:absolute after:inset-0 hover:underline">
                {s.name}
              </Link>
            </h2>
            <p className="mt-3 text-muted">{s.intro}</p>
            <p className="text-link mt-4" aria-hidden="true">
              Explore →
            </p>
          </article>
        ))}
      </div>
      <p className="container-page -mt-6 pb-12 text-xs text-muted">Images are illustrative.</p>
      <CtaBand title="Not sure which applies?" topic="A complete solar system" />
    </>
  );
}
