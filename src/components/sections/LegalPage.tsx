import { notFound } from "next/navigation";
import { showLegal } from "../../../content/business";
import { legalApproved, type LegalSection } from "../../../content/legal";
import { PageHeader } from "../ui/PageHeader";

export function LegalPage({ title, path, sections }: { title: string; path: string; sections: LegalSection[] }) {
  if (!showLegal) notFound();
  return (
    <>
      <PageHeader crumbs={[{ label: title, href: path }]} title={title} />
      <div className="container-page section">
        <div className="max-w-2xl space-y-8">
          {!legalApproved && <p className="border-l-2 border-orange-500 pl-4 font-medium">Draft awaiting the business owner’s approval. Not yet in force.</p>}
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="h3">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 text-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
