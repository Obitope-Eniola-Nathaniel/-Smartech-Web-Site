import { CatalogueBrowser } from "../../components/catalogue/CatalogueBrowser";
import { CtaBand } from "../../components/ui/CtaBand";
import { PageHeader } from "../../components/ui/PageHeader";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Solar and Electrical Products",
  description: "Browse solar panels, inverters, batteries, solar generators, lighting and electrical items. Request a quote from SMARTTECHLICS in Ikorodu.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Products", href: "/products" }]} title="Solar and electrical products">
        Choose a category to see what we can help with. Prices depend on the model and your requirements, so ask us for a quote.
      </PageHeader>
      <CatalogueBrowser />
      <CtaBand title="Looking for something else?" />
    </>
  );
}
