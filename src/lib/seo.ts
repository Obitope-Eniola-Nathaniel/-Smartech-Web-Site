import type { Metadata } from "next";
import { business } from "../../content/business";

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} | ${business.shortName}`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: business.name,
      locale: "en_NG",
      type: "website",
      images: ["/images/hero/home.webp"],
    },
  };
}
