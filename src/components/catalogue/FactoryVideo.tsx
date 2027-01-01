/** Rendered only in local previews until the owner approves publication. */
export function FactoryVideo() {
  return (
    <section aria-labelledby="video-title" className="section border-t border-border">
      <div className="container-page max-w-4xl">
        <h2 id="video-title" className="h2">
          Units on a production line
        </h2>
        <p className="mt-3 text-sm text-muted">Unapproved preview. Not published until the owner confirms the product and permission.</p>
        <figure className="mt-6">
          <video controls preload="none" playsInline poster="/videos/factory-poster.jpg" width={816} height={448} className="h-auto w-full bg-navy-900" aria-describedby="video-description">
            <source src="/videos/factory.mp4" type="video/mp4" />
          </video>
          <figcaption id="video-description" className="mt-3 text-sm text-muted">
            A short silent clip: the camera passes stacked and part-assembled solar generator units on a factory floor, with workers at benches.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
