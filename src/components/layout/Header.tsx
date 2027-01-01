"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "../../../content/home";

export function Header({ logo }: { logo: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? ("page" as const) : undefined;

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-19">
        <Link href="/">
          {logo}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 text-[15px] font-medium">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.href)} className="py-2 text-ink underline-offset-8 hover:text-blue-700 hover:underline aria-[current=page]:text-blue-700 aria-[current=page]:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact#quote" className="btn btn-primary max-sm:hidden">
            Request a Quote
          </Link>
          <button
            ref={toggle}
            type="button"
            className="btn btn-outline px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" strokeWidth="1.5">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 5h16M2 10h16M2 15h16" />}
            </svg>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-t border-border lg:hidden">
        <ul className="container-page py-2">
          {navigation.map((item) => (
            <li key={item.href} className="border-b border-border last:border-0">
              <Link href={item.href} aria-current={current(item.href)} className="block py-3.5 font-medium aria-[current=page]:text-blue-700" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
          <li className="py-3 sm:hidden">
            <Link href="/contact#quote" className="btn btn-primary w-full" onClick={() => setOpen(false)}>
              Request a Quote
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
