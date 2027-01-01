"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business } from "../../../content/business";

/** Appears on small screens once the hero has scrolled past, and steps aside at the quote section and footer. */
export function MobileBar() {
  const [show, setShow] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const update = () => {
      const quote = document.getElementById("quote");
      const nearQuote = quote ? quote.getBoundingClientRect().top < window.innerHeight : false;
      setShow(window.scrollY > 520 && !nearQuote);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

  if (!show) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-border bg-white p-3 md:hidden">
      <a href={`tel:${business.phones[0].e164}`} className="btn btn-outline">
        Call Us
      </a>
      <Link href="/contact#quote" className="btn btn-primary">
        Request a Quote
      </Link>
    </div>
  );
}
