export function SectionHeading({ eyebrow, title, children, id }: { eyebrow?: string; title: string; children?: React.ReactNode; id: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="h2 mt-3">
        {title}
      </h2>
      {children && <p className="mt-4 text-muted">{children}</p>}
    </div>
  );
}
