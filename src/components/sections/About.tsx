import Link from "next/link";
import { business, fullAddress } from "../../../content/business";
import { reasons } from "../../../content/home";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={`Why ${business.shortName}`} title="Based in Ikorodu, working on your power needs." id="about-title">
            {business.name} supplies solar and electrical equipment, installs solar systems and handles logistics.
          </SectionHeading>
          <p className="mt-6 border-l-2 border-orange-500 pl-4 text-sm text-muted">{fullAddress}</p>
          <Link href="/about" className="btn btn-outline mt-6 max-sm:w-full">
            About {business.shortName}
          </Link>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="border-t border-border py-5">
              <h3 className="font-heading font-semibold text-blue-700">{r.title}</h3>
              <p className="mt-2 text-sm text-muted">{r.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
