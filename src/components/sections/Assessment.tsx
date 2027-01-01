import Link from "next/link";
import { enquiryHref } from "../../lib/enquiry";

const steps = [
  { title: "List your appliances", detail: "What you want to keep running, and how many of each." },
  { title: "Estimate your hours", detail: "How long you use them, and how much backup you want." },
  { title: "Send it to us", detail: "We discuss suitable options and confirm sizing by assessment." },
];

export function Assessment() {
  return (
    <section id="assessment" aria-labelledby="assessment-title" className="section bg-navy-900 text-white">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 id="assessment-title" className="h2">
            Not sure what you need?
          </h2>
          <p className="mt-4 text-slate-300">
            You do not need to know solar terms. Tell us what you want to power and we will work out a starting point with you.
          </p>
          <Link href={enquiryHref("A complete solar system")} className="btn btn-primary mt-8 max-sm:w-full">
            Start My Enquiry
          </Link>
        </div>
        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-white/25 pt-4">
              <span className="font-heading text-sm font-bold text-yellow-400">{i + 1}</span>
              <h3 className="mt-2 font-heading font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{s.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
