import type { MetadataRoute } from "next";
import { baseUrl } from "../../content/business";
import { categories } from "../../content/catalogue";
import { products } from "../../content/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/products",
    "/services",
    "/solutions",
    "/solutions/residential",
    "/solutions/commercial",
    "/contact",
    ...categories.map((c) => `/products/${c.slug}`),
    ...products.filter((p) => p.verified).map((p) => `/products/${p.category}/${p.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, baseUrl).toString() }));
}
