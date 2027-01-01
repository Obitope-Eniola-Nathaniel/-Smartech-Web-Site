import { privacy } from "../../../content/legal";
import { LegalPage } from "../../components/sections/LegalPage";
import { legalApproved } from "../../../content/legal";
import { pageMetadata } from "../../lib/seo";

export const metadata = { ...pageMetadata({ title: "Privacy Policy", description: "How the SMARTTECHLICS website and business handle your information.", path: "/privacy" }), ...(!legalApproved && { robots: { index: false, follow: false } }) };

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" sections={privacy} />;
}
