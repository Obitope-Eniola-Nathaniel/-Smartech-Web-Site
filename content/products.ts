import type { StaticImageData } from "next/image";
import { z } from "zod";
import generator from "../public/images/categories/solar-generators.webp";

// Individual products. A product gets a public page only when `verified` is true, meaning the owner has
// confirmed the business sells it and that every detail listed here is correct. Leave unknown fields out.
export type Product = {
  slug: string;
  category: string;
  name: string;
  brand?: string;
  verified: boolean;
  summary: string;
  description: string;
  images: { src: StaticImageData; alt: string; illustrative?: boolean }[];
  specs?: [label: string, value: string][];
  applications?: string[];
  features?: string[];
  /** in naira; shown only when confirmed */
  price?: number;
  warranty?: string;
  availability?: string;
};

const image = { src: generator, alt: "Illustration of an Echo Series solar generator", illustrative: true };

// DRAFTS from supplier promotional material, not yet confirmed by the owner. No price or warranty on purpose.
export const products: Product[] = [
  {
    slug: "aurora-echo-1kwh",
    category: "solar-generators",
    name: "Aurora Power Echo Series 1 kWh",
    brand: "Aurora Power",
    verified: false,
    summary: "All-in-one solar generator, 1 kWh storage and 500 W output.",
    description: "An all-in-one unit combining battery and inverter, for smaller loads.",
    images: [image],
    specs: [["Storage", "1 kWh"], ["Rated output", "500 W"], ["Battery voltage", "3.2 V"]],
    applications: ["Lights, fans and phone or laptop charging"],
    features: ["Plug and play", "No installation needed"],
  },
  {
    slug: "aurora-echo-2kwh",
    category: "solar-generators",
    name: "Aurora Power Echo Series 2 kWh",
    brand: "Aurora Power",
    verified: false,
    summary: "All-in-one solar generator, 2 kWh storage and 1000 W output.",
    description: "An all-in-one unit combining battery and inverter, for longer backup or slightly larger loads.",
    images: [image],
    specs: [["Storage", "2 kWh"], ["Rated output", "1000 W"], ["Battery voltage", "6.4 V"]],
    applications: ["Lights, fans, television and laptop charging"],
    features: ["Plug and play", "No installation needed"],
  },
];

z.array(z.object({ slug: z.string().regex(/^[a-z0-9-]+$/), category: z.string(), verified: z.boolean(), price: z.number().positive().optional() })).parse(products);
