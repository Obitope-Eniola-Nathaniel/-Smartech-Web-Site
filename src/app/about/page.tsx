import Link from "next/link";
import arrays from "../../../public/images/lifestyle/battery-room.webp";
import { business, fullAddress } from "../../../content/business";
import { services } from "../../../content/home";
import { CtaBand } from "../../components/ui/CtaBand";
import { Editorial } from "../../components/ui/Editorial";
import { PageHeader } from "../../components/ui/PageHeader";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description: "SMARTTECHLICS SERVICES is a solar energy and electrical solutions business in Ikorodu, Lagos. Powering a Brighter Tomorrow.",
  path: "/about",
});

const problems = [
  ["Unreliable electricity", "Backup and solar systems for the hours the grid is not there."],
  ["Interrupted business", "Power planned around the equipment your work depends on."],
  ["Household comfort", "Light, air and refrigeration that carry on through outages."],
  ["Dependence on fuel and the grid", "Solar and storage to rely on them less."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "About", href: "/about" }]} title="Powering a Brighter Tomorrow">
        {business.name} is a solar energy and electrical solutions business in Ikorodu, Lagos State.
      </PageHeader>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="h2">What we do</h2>
            <p className="mt-4 text-muted">
              We supply solar and electrical equipment, install solar systems and handle logistics, for homes and for businesses.
            </p>
          </div>
          <ul className="border-t border-border">
            {services.map((s) => (
              <li key={s.name} className="border-b border-border py-4">
                <h3 className="font-heading font-semibold text-blue-700">{s.name}</h3>
                <p className="mt-1 text-sm text-muted">{s.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Editorial image={arrays} alt="Illustration of a battery rack and inverter installed in a room" caption="Illustrative image" tint title="The problems we help solve">
        <dl className="mt-6 border-t border-border">
          {problems.map(([name, detail]) => (
            <div key={name} className="border-b border-border py-4">
              <dt className="font-semibold">{name}</dt>
              <dd className="text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
        <Link href="/solutions" className="btn btn-outline mt-8 max-sm:w-full">
          See Our Solutions
        </Link>
      </Editorial>

      <section className="section">
        <div className="container-page">
          <h2 className="h2">Where to find us</h2>
          <p className="mt-4">{fullAddress}</p>
          <Link href="/contact" className="btn btn-outline mt-6 max-sm:w-full">
            Contact Details
          </Link>
        </div>
      </section>
      <CtaBand title="Tell us what you want to power." />
    </>
  );
}
