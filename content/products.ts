import type { StaticImageData } from "next/image";
import { z } from "zod";
import inverters from "../public/images/categories/inverters.webp";
import batteries from "../public/images/categories/batteries.webp";
import solarPanels from "../public/images/categories/solar-panels.webp";
import solarGenerators from "../public/images/categories/solar-generators.webp";
import streetLights from "../public/images/categories/street-lights.webp";
import floodlights from "../public/images/categories/floodlights.webp";
import electrical from "../public/images/categories/electrical.webp";

export type Category = {
  slug: string;
  name: string;
  summary: string;
  image: StaticImageData;
  alt: string;
};

export const coreCategories: Category[] = [
  {
    slug: "solar-panels",
    name: "Solar Panels",
    summary: "Turn daylight into electricity for your property.",
    image: solarPanels,
    alt: "Close view of solar panels on a roof",
  },
  {
    slug: "inverters",
    name: "Inverters",
    summary: "Convert solar and battery power for everyday appliances.",
    image: inverters,
    alt: "Illustration of two wall-mounted inverters above a set of batteries",
  },
  {
    slug: "batteries",
    name: "Batteries",
    summary: "Store energy for when you need it.",
    image: batteries,
    alt: "Illustration of rack-mounted storage batteries on a pallet",
  },
  {
    slug: "solar-generators",
    name: "Solar Generators",
    summary: "Compact, movable backup power in one unit.",
    image: solarGenerators,
    alt: "An all-in-one solar generator with two power sockets",
  },
];

export const moreCategories: Category[] = [
  {
    slug: "street-lights",
    name: "Solar Street Lights",
    summary: "Outdoor lighting for streets and compounds.",
    image: streetLights,
    alt: "A solar street light head with six LED panels",
  },
  {
    slug: "floodlights",
    name: "Solar Floodlights",
    summary: "Wide-area light for yards, shops and sites.",
    image: floodlights,
    alt: "An LED floodlight",
  },
  {
    slug: "electrical",
    name: "Electrical Appliances",
    summary: "Sockets, switches and LED bulbs.",
    image: electrical,
    alt: "A display board of wall switches and sockets",
  },
];

export const otherCategories = ["Solar appliances", "Solar-powered power banks", "Electric vehicle chargers"];

/** Options offered in the enquiry panel. */
export const enquiryTopics = [
  "A complete solar system",
  "Solar installation",
  ...[...coreCategories, ...moreCategories].map((c) => c.name),
  ...otherCategories,
  "Logistics",
] as const;

z.array(z.string().min(1)).parse(enquiryTopics);
