import Image from "next/image";
import Link from "next/link";
import { services } from "../../../content/home";
import installation from "../../../public/images/services/installation.webp";
import { SectionHeading } from "../ui/SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-grey-50">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <figure>
          <Image
            src={installation}
            alt="Illustration of a technician in safety gear fixing a solar panel to a roof"
            sizes="(min-width: 1024px) 570px, 100vw"
            placeholder="blur"
            className="w-full rounded-card"
          />
          <figcaption className="mt-2 text-xs text-muted">Illustrative image</figcaption>
        </figure>
        <div>
          <SectionHeading eyebrow="Power your world" title="Energy independence starts here." id="services-title">
            From product selection to installation, we help you find the right energy solution.
          </SectionHeading>
          <dl className="mt-8 border-t border-border">
            {services.map((s) => (
              <div key={s.name} className="border-b border-border py-4">
                <dt className="font-heading font-semibold text-blue-700">{s.name}</dt>
                <dd className="mt-1 text-sm text-muted">{s.detail}</dd>
              </div>
            ))}
          </dl>
          <Link href="/services" className="btn btn-outline mt-8 max-sm:w-full">
            Discover Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
