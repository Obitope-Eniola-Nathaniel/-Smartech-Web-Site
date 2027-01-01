import Link from "next/link";
import { business, fullAddress, showLegal, socialLinks } from "../../../content/business";
import { categories } from "../../../content/catalogue";
import { services } from "../../../content/home";
import { Logo } from "../ui/Logo";

const heading = "text-sm font-semibold uppercase tracking-[0.08em] text-yellow-400";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <span className="inline-block rounded-card bg-white px-4 py-3">
            <Logo />
          </span>
          <p className="mt-5 max-w-xs text-sm">{business.description}</p>
          <p className="mt-3 font-heading font-semibold text-white">{business.tagline}.</p>
        </div>
        <div>
          <h2 className={heading}>Products</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="hover:text-white hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.name}>
                <Link href="/services" className="hover:text-white hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Contact</h2>
          <address className="mt-4 text-sm not-italic">
            <p>{fullAddress}</p>
            <ul className="mt-3 space-y-1">
              {business.phones.map((p) => (
                <li key={p.e164}>
                  <a href={`tel:${p.e164}`} className="inline-block py-1 font-semibold text-white hover:underline">
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-5 text-sm max-md:pb-24">
          <p>
            © {new Date().getFullYear()} {business.name}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {[{ label: "About", href: "/about" }, { label: "Solutions", href: "/solutions" }, { label: "Contact", href: "/contact" }, ...(showLegal ? [{ label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }] : []), ...socialLinks].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
