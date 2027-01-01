import { terms } from "../../../content/legal";
import { LegalPage } from "../../components/sections/LegalPage";
import { legalApproved } from "../../../content/legal";
import { pageMetadata } from "../../lib/seo";

export const metadata = { ...pageMetadata({ title: "Terms of Use", description: "Terms for using the SMARTTECHLICS SERVICES website.", path: "/terms" }), ...(!legalApproved && { robots: { index: false, follow: false } }) };

export default function TermsPage() {
  return <LegalPage title="Terms of Use" path="/terms" sections={terms} />;
}
