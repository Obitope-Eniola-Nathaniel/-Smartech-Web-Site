import { describe, expect, it, vi } from "vitest";
import { publishedProducts, searchCatalogue } from "../../src/lib/catalogue";
import { enquiryHref } from "../../src/lib/enquiry";
import type { Category, Item } from "../../content/catalogue";
import type { Product } from "../../content/products";

// content imports images, which only the Next build understands
vi.mock("next/image", () => ({ default: () => null }));

const category = (slug: string, name: string, group: Category["group"]) =>
  ({ slug, name, group, summary: "", keywords: "", description: "", uses: [], askUs: [] }) as Category;
const categories = [category("batteries", "Batteries", "Power and storage"), category("floodlights", "Solar Floodlights", "Lighting")];
const items = [{ ref: "FL-1", category: "floodlights", label: "Grey LED floodlight" }] as Item[];
const slugs = (query: string, group = "") => searchCatalogue(categories, items, query, group).map((r) => r.category.slug);

describe("catalogue search", () => {
  it("matches category names and item labels, ignoring case", () => {
    expect(slugs("BATTER")).toEqual(["batteries"]);
    expect(slugs("grey led")).toEqual(["floodlights"]);
    expect(slugs("fl-1")).toEqual(["floodlights"]);
    expect(slugs("windmill")).toEqual([]);
  });

  it("combines the group filter with the search", () => {
    expect(slugs("", "Lighting")).toEqual(["floodlights"]);
    expect(slugs("battery", "Lighting")).toEqual([]);
  });
});

describe("publication rules", () => {
  const drafts = [{ slug: "a", verified: false }, { slug: "b", verified: true }] as Product[];
  it("keeps unverified products off the public site", () => {
    expect(publishedProducts(drafts, false).map((p) => p.slug)).toEqual(["b"]);
    expect(publishedProducts(drafts, true)).toHaveLength(2);
  });

  it("builds enquiry links that carry the subject and item", () => {
    expect(enquiryHref()).toBe("/contact#quote");
    expect(enquiryHref("Solar Floodlights", "FL-1")).toBe("/contact?topic=Solar+Floodlights&item=FL-1#quote");
  });
});
