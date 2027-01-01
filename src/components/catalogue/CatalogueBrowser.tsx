"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, groups, items } from "../../../content/catalogue";
import { searchCatalogue } from "../../lib/catalogue";
import { CategoryCard } from "../ui/CategoryCard";

export function CatalogueBrowser() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const results = searchCatalogue(categories, items, query, group);
  // Categories still awaiting photographs are listed as text, not as empty picture frames.
  const pictured = results.filter((r) => r.category.image);
  const unpictured = results.filter((r) => !r.category.image);

  return (
    <div className="container-page py-10 lg:py-14">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <label className="block w-full text-sm font-medium lg:max-w-sm">
          Search products
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="For example: battery, socket, floodlight"
            className="mt-1.5 w-full rounded-control border border-control px-3 py-3 text-base"
          />
        </label>
        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
          {["", ...groups].map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className="chip">
              {g || "All"}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="mt-6 text-sm text-muted">
        {results.length} {results.length === 1 ? "category" : "categories"}
      </p>

      {results.length > 0 ? (
        <>
          <ul className="mt-3 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {pictured.map(({ category }) => (
              <CategoryCard key={category.slug} category={category} heading="h2" />
            ))}
          </ul>
          <ul className="mt-8 grid border-t border-border sm:grid-cols-2 sm:gap-x-8">
            {unpictured.map(({ category }) => (
              <li key={category.slug} className="relative border-b border-border py-5">
                <h2 className="h3">
                  <Link href={`/products/${category.slug}`} className="after:absolute after:inset-0 hover:underline">
                    {category.name}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-muted">{category.summary}</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="mt-3 border-y border-border py-10">
          <p className="font-medium">Nothing matches that search.</p>
          <p className="mt-1 text-muted">
            Try another word, or{" "}
            <Link href="/contact#quote" className="text-blue-700 underline underline-offset-4">
              ask us for it
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
