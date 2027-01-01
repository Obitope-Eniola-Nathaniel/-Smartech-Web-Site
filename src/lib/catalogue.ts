import type { Category, Item } from "../../content/catalogue";
import type { Product } from "../../content/products";

/** Drafts stay off the public site unless a local preview asks for them. */
export const publishedProducts = (all: Product[], preview: boolean) => all.filter((p) => p.verified || preview);

export type Entry = { category: Category; items: Item[] };

const words = (text: string) => text.toLowerCase().split(/\s+/).filter(Boolean);

/** Every word typed must appear in the category or one of its item labels. */
export function searchCatalogue(categories: Category[], items: Item[], query: string, group: string): Entry[] {
  const terms = words(query);
  return categories
    .filter((c) => !group || c.group === group)
    .map((category) => ({ category, items: items.filter((i) => i.category === category.slug) }))
    .filter(({ category, items }) => {
      const text = [category.name, category.summary, category.keywords, ...items.map((i) => `${i.label} ${i.ref} ${i.type ?? ""}`)]
        .join(" ")
        .toLowerCase();
      return terms.every((t) => text.includes(t));
    });
}
