import { business, fullAddress } from "../../../content/business";
import { coreCategories, moreCategories } from "../../../content/products";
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
            {[...coreCategories, ...moreCategories].map((c) => (
              <li key={c.slug}>
                <a href="#products" className="hover:text-white hover:underline">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.name}>
                <a href="#services" className="hover:text-white hover:underline">
                  {s.name}
                </a>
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
        <p className="container-page py-5 text-sm">
          © {new Date().getFullYear()} {business.name}
        </p>
      </div>
    </footer>
  );
}
