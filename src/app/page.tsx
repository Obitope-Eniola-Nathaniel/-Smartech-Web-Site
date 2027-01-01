import { business } from "../../content/business";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { MobileBar } from "../components/layout/MobileBar";
import { About } from "../components/sections/About";
import { Assessment } from "../components/sections/Assessment";
import { Faq } from "../components/sections/Faq";
import { Hero } from "../components/sections/Hero";
import { Products } from "../components/sections/Products";
import { Quote } from "../components/sections/Quote";
import { Services } from "../components/sections/Services";
import { Solutions } from "../components/sections/Solutions";
import { ValueStrip } from "../components/sections/ValueStrip";
import { Logo } from "../components/ui/Logo";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  slogan: business.tagline,
  description: business.description,
  telephone: business.phones.map((p) => p.e164),
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.area,
    addressRegion: business.address.state,
    addressCountry: "NG",
  },
};

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header logo={<Logo />} />
      <main id="main">
        <Hero />
        <ValueStrip />
        <Products />
        <Services />
        <Solutions />
        <Assessment />
        <About />
        <Faq />
        <Quote />
      </main>
      <Footer />
      <MobileBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
