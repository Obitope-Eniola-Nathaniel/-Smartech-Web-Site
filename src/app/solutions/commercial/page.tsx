import image from "../../../../public/images/lifestyle/equipment-room.webp";
import { solutions } from "../../../../content/solutions";
import { SolutionPage } from "../../../components/sections/SolutionPage";
import { pageMetadata } from "../../../lib/seo";

const solution = solutions[1];

export const metadata = pageMetadata({ title: "Commercial Solar Solutions", description: solution.meta, path: "/solutions/commercial" });

export default function CommercialPage() {
  return <SolutionPage solution={solution} image={image} alt="Illustration of inverters and batteries in an equipment room" caption="Illustrative image, not a company installation" />;
}
