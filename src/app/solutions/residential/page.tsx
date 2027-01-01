import image from "../../../../public/images/services/installation.webp";
import { solutions } from "../../../../content/solutions";
import { SolutionPage } from "../../../components/sections/SolutionPage";
import { pageMetadata } from "../../../lib/seo";

const solution = solutions[0];

export const metadata = pageMetadata({ title: "Residential Solar Solutions", description: solution.meta, path: "/solutions/residential" });

export default function ResidentialPage() {
  return <SolutionPage solution={solution} image={image} alt="Illustration of a technician fitting solar panels to a house roof" caption="Illustrative image, not a company installation" />;
}
