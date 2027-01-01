import { faqs } from "../../../content/home";
import { SectionHeading } from "../ui/SectionHeading";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-grey-50">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading title="Common questions" id="faq-title">
          Performance depends on system configuration, how you use it and local conditions.
        </SectionHeading>
        <div className="border-t border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-heading font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-xl font-normal text-blue-700 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 pr-8 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
