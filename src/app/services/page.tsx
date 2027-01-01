import Link from "next/link";
import installation from "../../../public/images/services/installation.webp";
import arrays from "../../../public/images/lifestyle/equipment-room.webp";
import { CtaBand } from "../../components/ui/CtaBand";
import { Editorial } from "../../components/ui/Editorial";
import { JsonLd } from "../../components/ui/JsonLd";
import { PageHeader } from "../../components/ui/PageHeader";
import { business } from "../../../content/business";
import { services } from "../../../content/home";
import { enquiryHref } from "../../lib/enquiry";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Solar Installation and Supply, Ikorodu, Lagos",
  description: "Solar energy solutions, equipment supply, installation and logistics from SMARTTECHLICS in Ikorodu, Lagos.",
  path: "/services",
});

const steps = [
  ["Tell us your needs", "The appliances you rely on, your hours of use and where the system will go."],
  ["Agree the options", "We talk through suitable equipment and prepare a quotation."],
  ["Confirm on site", "Sizing and placement are checked for your property before installation."],
  ["Install", "The equipment is fitted and set up, and you are shown how to use it."],
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Services", href: "/services" }]} title="From choosing equipment to putting it to work">
        We help households and businesses deal with unreliable electricity: choosing the right equipment, supplying it and installing it.
      </PageHeader>

      <Editorial first image={arrays} alt="Illustration of inverters and batteries in an equipment room" caption="Illustrative image" title="Solar energy solutions and equipment">
        <p className="mt-4 text-muted">A system that suits you starts with what you need to keep running, not with a particular product.</p>
        <ul className="mt-6 border-t border-border">
          <li className="border-b border-border py-3">Help working out which appliances to back up</li>
          <li className="border-b border-border py-3">Panels, inverters, batteries, generators and lighting</li>
          <li className="border-b border-border py-3">Options for homes and for businesses</li>
        </ul>
        <Link href="/products" className="btn btn-outline mt-8 max-sm:w-full">
          Browse Products
        </Link>
      </Editorial>

      <Editorial image={installation} alt="Illustration of a technician in safety gear fixing a solar panel to a roof" caption="Illustrative image" flip tint title="Solar installation">
        <p className="mt-4 text-muted">Good equipment still needs to be fitted properly. This is how an installation usually goes.</p>
        <ol className="mt-6 border-t border-border">
          {steps.map(([name, detail], i) => (
            <li key={name} className="flex gap-4 border-b border-border py-4">
              <span className="font-heading font-bold text-blue-700">{i + 1}</span>
              <span>
                <span className="font-semibold">{name}.</span> <span className="text-muted">{detail}</span>
              </span>
            </li>
          ))}
        </ol>
        <Link href={enquiryHref("Solar installation")} className="btn btn-primary mt-8 max-sm:w-full">
          Ask About Installation
        </Link>
      </Editorial>

      <section className="section">
        <div className="container-page">
          <h2 className="h2">Logistics</h2>
          <p className="mt-4 max-w-2xl text-muted">Panels and batteries are heavy and need careful handling. Ask us about getting equipment to your location.</p>
          <Link href={enquiryHref("Logistics")} className="btn btn-outline mt-6 max-sm:w-full">
            Ask About Logistics
          </Link>
        </div>
      </section>

      <CtaBand title="Ready to discuss your power needs?" topic="A complete solar system" />
      <JsonLd data={services.map((s) => ({ "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.detail, provider: { "@type": "LocalBusiness", name: business.name } }))} />
    </>
  );
}
