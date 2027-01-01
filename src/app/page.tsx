import { About } from "../components/sections/About";
import { Assessment } from "../components/sections/Assessment";
import { Faq } from "../components/sections/Faq";
import { Hero } from "../components/sections/Hero";
import { Products } from "../components/sections/Products";
import { Quote } from "../components/sections/Quote";
import { Services } from "../components/sections/Services";
import { Solutions } from "../components/sections/Solutions";
import { ValueStrip } from "../components/sections/ValueStrip";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Solar Energy Solutions in Ikorodu, Lagos",
  description: "Solar panels, inverters, batteries and installation for homes and businesses. Visit SMARTTECHLICS in Ikorodu or request a quote.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <ValueStrip />
      <Products />
      <Services />
      <Solutions />
      <Assessment />
      <About />
      <Faq />
      <Quote />
    </>
  );
}
