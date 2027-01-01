import { business, fullAddress, previewUnapproved, socialLinks } from "../../../content/business";
import { products } from "../../../content/products";
import { publishedProducts } from "../../lib/catalogue";
import { Quote } from "../../components/sections/Quote";
import { PageHeader } from "../../components/ui/PageHeader";
import { whatsappUrl } from "../../lib/enquiry";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us in Ikorodu",
  description: "Call, message or visit SMARTTECHLICS at 2 Adeyiga Street, Benson B/Stop, Ikorodu, Lagos. Request a solar or electrical quote.",
  path: "/contact",
});

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

export default function ContactPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Contact", href: "/contact" }]} title="Talk to us">
        Call either number, visit us in Ikorodu, or prepare a quote request below.
      </PageHeader>

      <div className="container-page grid gap-8 py-10 md:grid-cols-3 lg:py-14">
        <section className="border-t-2 border-blue-700 pt-4">
          <h2 className="h3">Phone</h2>
          <ul className="mt-2">
            {business.phones.map((p) => (
              <li key={p.e164}>
                <a href={`tel:${p.e164}`} className="inline-block py-1.5 text-lg font-semibold text-blue-700 hover:underline">
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
          {business.whatsapp && (
            <a href={whatsappUrl(business.whatsapp, "Hello SMARTTECHLICS, I would like to ask about your solar solutions.")} className="btn btn-outline mt-3" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          )}
        </section>
        <section className="border-t-2 border-blue-700 pt-4">
          <h2 className="h3">Address</h2>
          <address className="mt-3 not-italic">{fullAddress}</address>
          <a href={mapUrl} className="text-link mt-2 inline-block py-1" target="_blank" rel="noopener noreferrer">
            Find on Google Maps <span aria-hidden="true">↗</span>
          </a>
        </section>
        <section className="border-t-2 border-blue-700 pt-4">
          <h2 className="h3">Before you call</h2>
          <p className="mt-3 text-muted">Have a list of the appliances you want to power, how many hours you use them, and your location.</p>
          {socialLinks.length > 0 && (
            <ul className="mt-3 flex gap-4">
              {socialLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-link" target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="border-t border-border">
        <Quote onContactPage products={publishedProducts(products, previewUnapproved).map(({ slug, name, category }) => ({ slug, name, category }))} />
      </div>
    </>
  );
}
