import Image from "next/image";
import Link from "next/link";
import business from "../../../public/images/lifestyle/equipment-room.webp";
import { SectionHeading } from "../ui/SectionHeading";

const solutions = [
  {
    title: "For your home",
    summary: "Comfort, convenience and peace of mind.",
    needs: "Keep lights, fans, the fridge and the television going when the grid does not.",
    cta: "Solutions for your home",
    href: "/solutions/residential",
    // No family photograph has been supplied yet. Add { image, alt } here when it arrives.
    image: undefined,
    alt: "",
  },
  {
    title: "For your business",
    summary: "Reliable energy solutions to support your daily operations.",
    needs: "Plan backup around the equipment your work cannot do without.",
    cta: "Solutions for your business",
    href: "/solutions/commercial",
    image: business,
    alt: "Illustration of inverters and batteries in an equipment room",
  },
];

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="section">
      <div className="container-page">
        <SectionHeading title="Powering a better everyday life." id="solutions-title">
          Power cuts interrupt evenings at home and hours of trade. Start with what matters most to you.
        </SectionHeading>
        <p className="mt-8 text-xs text-muted">Photographs are illustrative.</p>
        <div className="mt-2 grid gap-10 md:grid-cols-2 md:gap-6 lg:gap-10">
          {solutions.map((s) => (
            <article key={s.title} className="flex flex-col">
              {s.image ? (
                <Image src={s.image} alt={s.alt} sizes="(min-width: 768px) 570px, 100vw" placeholder="blur" className="aspect-[3/2] w-full rounded-card object-cover" />
              ) : (
                <div className="flex aspect-[3/2] w-full items-end rounded-card bg-navy-900 p-6 sm:p-8">
                  <p className="font-heading text-2xl font-semibold leading-snug text-white lg:text-3xl">
                    Evenings that carry on when the power goes out.
                  </p>
                </div>
              )}
              <h3 className="h3 mt-6">{s.title}</h3>
              <p className="mt-2 font-medium">{s.summary}</p>
              <p className="mt-1 flex-1 text-muted">{s.needs}</p>
              <p className="mt-4">
                <Link href={s.href} className="text-link">
                  {s.cta} <span aria-hidden="true">→</span>
                </Link>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
