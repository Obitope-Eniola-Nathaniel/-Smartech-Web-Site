import type { StaticImageData } from "next/image";
import { z } from "zod";
import solarPanelsImg from "../public/images/categories/solar-panels.webp";
import invertersImg from "../public/images/categories/inverters.webp";
import batteriesImg from "../public/images/categories/batteries.webp";
import solarGeneratorsImg from "../public/images/categories/solar-generators.webp";
import streetLightsImg from "../public/images/categories/street-lights.webp";
import floodlightsImg from "../public/images/categories/floodlights.webp";
import electricalImg from "../public/images/categories/electrical.webp";
import sl1 from "../public/images/items/sl-1.webp";
import sl2 from "../public/images/items/sl-2.webp";
import sl3 from "../public/images/items/sl-3.webp";
import sl4 from "../public/images/items/sl-4.webp";
import fl1 from "../public/images/items/fl-1.webp";
import fl2 from "../public/images/items/fl-2.webp";
import el1 from "../public/images/items/el-1.webp";
import el2 from "../public/images/items/el-2.webp";
import el3 from "../public/images/items/el-3.webp";
import el4 from "../public/images/items/el-4.webp";
import el5 from "../public/images/items/el-5.webp";
import el6 from "../public/images/items/el-6.webp";
import el7 from "../public/images/items/el-7.webp";

export const groups = ["Power and storage", "Lighting", "Electrical and mobility"] as const;
export type Group = (typeof groups)[number];

export type Category = {
  slug: string;
  name: string;
  group: Group;
  /** one line, used on cards and as the meta description lead */
  summary: string;
  description: string;
  uses: string[];
  /** what helps the business quote accurately */
  askUs: string[];
  image?: StaticImageData;
  alt?: string;
  /** true when the picture is generated artwork, so it is captioned as such */
  illustrative?: boolean;
  keywords: string;
};

export const categories: Category[] = [
  {
    slug: "solar-panels",
    name: "Solar Panels",
    group: "Power and storage",
    summary: "Turn daylight into electricity for your property.",
    description:
      "Solar panels produce electricity from daylight. How many you need depends on the energy you use, the space and direction of your roof, and any shading.",
    uses: ["Charging a home or business battery system", "Running daytime loads", "Reducing reliance on the grid and fuel generators"],
    askUs: ["Where the panels would go (roof type and size)", "What you want to power", "Whether you already have an inverter or batteries"],
    image: solarPanelsImg,
    alt: "Illustration of solar panels on a roof",
    illustrative: true,
    keywords: "pv module roof",
  },
  {
    slug: "inverters",
    name: "Inverters",
    group: "Power and storage",
    summary: "Convert solar and battery power for everyday appliances.",
    description:
      "An inverter turns the power stored in batteries, or produced by panels, into the electricity your appliances use. It has to be sized for everything running together, including the extra draw when motors start.",
    uses: ["Backup power during outages", "Solar systems with battery storage", "Homes, offices and shops"],
    askUs: ["The appliances you want to run at the same time", "Any pumps, air conditioners or freezers", "Your current setup, if you have one"],
    image: invertersImg,
    alt: "Illustration of two wall-mounted inverters above a set of batteries",
    illustrative: true,
    keywords: "hybrid inverter kva backup",
  },
  {
    slug: "batteries",
    name: "Batteries",
    group: "Power and storage",
    summary: "Store energy for when you need it.",
    description:
      "Batteries hold energy for use at night or during outages. Backup time depends on battery capacity and what is connected to it.",
    uses: ["Night-time power", "Backup during grid outages", "Storing solar energy produced in the day"],
    askUs: ["How many hours of backup you want", "What must stay on", "Your inverter model, if you have one"],
    image: batteriesImg,
    alt: "Illustration of rack-mounted storage batteries on a pallet",
    illustrative: true,
    keywords: "lithium storage kwh",
  },
  {
    slug: "solar-generators",
    name: "Solar Generators",
    group: "Power and storage",
    summary: "Compact, movable backup power in one unit.",
    description:
      "A solar generator combines a battery and inverter in one unit that can be recharged from solar panels. It suits smaller loads and places where you want something simple to move.",
    uses: ["Lights, fans, phones and laptops", "Small shops and kiosks", "Flats where a full installation is not practical"],
    askUs: ["The devices you want to run", "How long you need them to run", "Whether you want a solar panel with it"],
    image: solarGeneratorsImg,
    alt: "Illustration of an all-in-one solar generator with two power sockets",
    illustrative: true,
    keywords: "portable power station all in one",
  },
  {
    slug: "solar-appliances",
    name: "Solar Appliances",
    group: "Power and storage",
    summary: "Appliances chosen to work with solar power.",
    description: "Ask us which solar appliances are available. Tell us what job you need done and we will let you know the options.",
    uses: ["Homes and small businesses that want to manage their power use"],
    askUs: ["The kind of appliance you are looking for", "How you plan to power it"],
    keywords: "appliance",
  },
  {
    slug: "street-lights",
    name: "Solar Street Lights",
    group: "Lighting",
    summary: "Outdoor lighting for streets and compounds.",
    description:
      "Solar street lights charge during the day and light up at night without mains wiring. The right model depends on mounting height, the area to cover and how long it should stay on.",
    uses: ["Streets and estate roads", "Compounds and car parks", "Community and institutional grounds"],
    askUs: ["How many points you want lit", "Mounting height or pole type", "Your location"],
    image: streetLightsImg,
    alt: "A solar street light head with six LED panels",
    keywords: "outdoor lamp road estate security",
  },
  {
    slug: "floodlights",
    name: "Solar Floodlights",
    group: "Lighting",
    summary: "Wide-area light for yards, shops and sites.",
    description: "Floodlights spread light over a wide area. Tell us the space you need to light and we will help you choose.",
    uses: ["Yards and gates", "Shop fronts and signage", "Work sites and open areas"],
    askUs: ["The size of the area", "Where the light can be fixed", "How many hours it should run"],
    image: floodlightsImg,
    alt: "An LED floodlight",
    keywords: "outdoor security light",
  },
  {
    slug: "power-banks",
    name: "Solar-Powered Power Banks",
    group: "Electrical and mobility",
    summary: "Portable charging for phones and small devices.",
    description: "Ask us about the solar-powered power banks currently available.",
    uses: ["Keeping phones charged during outages and travel"],
    askUs: ["The devices you want to charge", "How many you need"],
    keywords: "powerbank phone charger portable",
  },
  {
    slug: "electrical",
    name: "Electrical Appliances",
    group: "Electrical and mobility",
    summary: "Sockets, switches and LED bulbs.",
    description: "Electrical fittings for new wiring, replacements and upgrades, including wall sockets, switches and LED bulbs.",
    uses: ["Home and office fittings", "Renovations and new buildings", "Replacing lamps with LED bulbs"],
    askUs: ["The item and colour you want", "Quantity", "A photo of what you are replacing, if that helps"],
    image: electricalImg,
    alt: "A display board of wall switches and sockets",
    keywords: "socket switch bulb usb fitting",
  },
  {
    slug: "ev-chargers",
    name: "Electric Vehicle Chargers",
    group: "Electrical and mobility",
    summary: "Charging equipment for electric vehicles.",
    description: "Ask us about electric vehicle charging equipment and what your property's power supply can support.",
    uses: ["Homes and business premises with electric vehicles"],
    askUs: ["Your vehicle model", "Where the charger would be fitted", "Your current power supply"],
    keywords: "ev car charging",
  },
];

/** Photographs of items we can be asked about. The reference is ours, not a model number. */
export type Item = { ref: string; category: string; label: string; image: StaticImageData; type?: string };

export const items: Item[] = [
  { ref: "SL-1", category: "street-lights", label: "Black solar street light with six LED panels", image: sl1 },
  { ref: "SL-2", category: "street-lights", label: "Black solar street light with twelve LED panels, shown with its box", image: sl2 },
  { ref: "SL-3", category: "street-lights", label: "Black solar street lights in three sizes", image: sl3 },
  { ref: "SL-4", category: "street-lights", label: "Grey street lights in three sizes", image: sl4 },
  { ref: "FL-1", category: "floodlights", label: "Grey LED floodlight", image: fl1 },
  { ref: "FL-2", category: "floodlights", label: "Black solar floodlights", image: fl2 },
  { ref: "EL-1", category: "electrical", type: "Sockets", label: "Champagne wall socket with USB charging ports", image: el1 },
  { ref: "EL-2", category: "electrical", type: "Sockets", label: "Black wall socket with USB charging ports", image: el2 },
  { ref: "EL-3", category: "electrical", type: "Sockets", label: "Sockets and switches in several finishes", image: el3 },
  { ref: "EL-4", category: "electrical", type: "Switches and sockets", label: "Black switch and socket range", image: el4 },
  { ref: "EL-5", category: "electrical", type: "Switches and sockets", label: "Grey switch and socket range", image: el5 },
  { ref: "EL-6", category: "electrical", type: "Switches and sockets", label: "White switch and socket range", image: el6 },
  { ref: "EL-7", category: "electrical", type: "Bulbs", label: "LED bulbs in a range of sizes", image: el7 },
];

/** Categories shown on the homepage; the rest are reached through the catalogue. */
export const featuredSlugs = ["solar-panels", "inverters", "batteries", "solar-generators"];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const itemsIn = (slug: string) => items.filter((i) => i.category === slug);

/** Options offered in the enquiry panel. */
export const enquiryTopics: string[] = [
  "A complete solar system",
  "Solar installation",
  ...categories.map((c) => c.name),
  "Logistics",
];

z.array(z.object({ ref: z.string(), category: z.enum(categories.map((c) => c.slug) as [string, ...string[]]) })).parse(items);
