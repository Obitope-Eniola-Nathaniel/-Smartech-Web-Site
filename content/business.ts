import { legalApproved } from "./legal";
import { z } from "./schema";

// The only place business facts live. Add nothing here that the owner has not confirmed.
const phone = z.object({ display: z.string(), e164: z.string().regex(/^\+234\d{10}$/) });

const schema = z.object({
  name: z.string(),
  shortName: z.string(),
  tagline: z.string(),
  description: z.string(),
  address: z.object({ street: z.string(), area: z.string(), state: z.string(), country: z.string() }),
  phones: z.array(phone).min(1),
  /** Hidden everywhere until the owner confirms which number receives WhatsApp. */
  whatsapp: z.string().regex(/^234\d{10}$/).nullable(),
});

export const business = schema.parse({
  name: "SMARTTECHLICS SERVICES",
  shortName: "SMARTTECHLICS",
  tagline: "Powering a Brighter Tomorrow",
  description: "Solar energy and electrical solutions for homes and businesses, based in Ikorodu, Lagos.",
  address: {
    street: "2 Adeyiga Street, Benson B/Stop",
    area: "Ikorodu",
    state: "Lagos State",
    country: "Nigeria",
  },
  phones: [
    { display: "0708 075 8184", e164: "+2347080758184" },
    { display: "0810 176 1130", e164: "+2348101761130" },
  ],
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null,
});

export const fullAddress = `${business.address.street}, ${business.address.area}, ${business.address.state}, ${business.address.country}`;

/** Set only at official launch. Its presence is what allows search engines to index the site. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || null;

/** Drafts can be read on review deployments but are never published on the official site. */
export const showLegal = legalApproved || !siteUrl;

/** Address used for canonical and social links. On Vercel previews it follows the deployment. */
export const baseUrl =
  siteUrl ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Shows draft products and unapproved media. For local review only. */
export const previewUnapproved = process.env.NEXT_PUBLIC_PREVIEW_UNAPPROVED === "1";

/** Add only accounts the owner confirms are official. */
export const socialLinks: { label: string; href: string }[] = [];
