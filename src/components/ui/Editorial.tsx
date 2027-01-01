import Image, { type StaticImageData } from "next/image";

/** Photograph beside text. `flip` puts the photograph on the right on wide screens. */
export function Editorial({ image, alt, caption, flip, tint, first, title, children }: { image: StaticImageData; alt: string; caption?: string; flip?: boolean; tint?: boolean; first?: boolean; title: string; children: React.ReactNode }) {
  return (
    <section className={`section ${tint ? "bg-grey-50" : ""}`}>
      <div className="container-page grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <figure className={flip ? "lg:order-last" : ""}>
          <Image src={image} alt={alt} sizes="(min-width: 1024px) 570px, 100vw" placeholder="blur" loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : "auto"} className="aspect-[4/3] w-full rounded-card object-cover" />
          {caption && <figcaption className="mt-2 text-xs text-muted">{caption}</figcaption>}
        </figure>
        <div>
          <h2 className="h2">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}
