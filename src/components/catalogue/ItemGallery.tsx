"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Item } from "../../../content/catalogue";
import { enquiryHref } from "../../lib/enquiry";

export function ItemGallery({ items, topic }: { items: Item[]; topic: string }) {
  const types = [...new Set(items.flatMap((i) => (i.type ? [i.type] : [])))];
  const [type, setType] = useState("");
  const shown = items.filter((i) => !type || i.type === type);

  return (
    <>
      {types.length > 1 && (
        <div role="group" aria-label="Filter by kind" className="mt-6 flex flex-wrap gap-2">
          {["", ...types].map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className="chip">
              {t || "All"}
            </button>
          ))}
        </div>
      )}
      <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 min-[420px]:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li key={i.ref} id={i.ref} className="flex flex-col">
            <div className="relative aspect-square border border-border bg-white">
              <Image src={i.image} alt={i.label} fill sizes="(min-width: 1024px) 380px, 50vw" className="object-contain" />
            </div>
            <p className="mt-3 flex-1 font-medium">{i.label}</p>
            <p className="mt-1 text-sm text-muted">Ref {i.ref}</p>
            <p className="mt-2">
              <Link href={enquiryHref(topic, i.ref)} className="text-link">
                Enquire<span className="sr-only"> about {i.ref}</span> <span aria-hidden="true">→</span>
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
