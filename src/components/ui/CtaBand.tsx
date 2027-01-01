import Link from "next/link";
import { business } from "../../../content/business";
import { enquiryHref } from "../../lib/enquiry";

export function CtaBand({ title, topic }: { title: string; topic?: string }) {
  return (
    <section className="bg-navy-900 text-white">
      <div className="container-page flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="mt-3 text-slate-300">Tell us what you need to power and we will talk you through the options.</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href={enquiryHref(topic)} className="btn btn-primary">
            Request a Quote
          </Link>
          <a href={`tel:${business.phones[0].e164}`} className="btn btn-on-navy">
            Call {business.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}
