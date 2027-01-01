"use client";

import { business } from "../../content/business";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="container-page section">
      <h1 className="h2">Something went wrong.</h1>
      <p className="mt-4 text-muted">Please try again, or call us on {business.phones[0].display}.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" className="btn btn-outline" onClick={reset}>
          Try Again
        </button>
        <a href={`tel:${business.phones[0].e164}`} className="btn btn-primary">
          Call Us
        </a>
      </div>
    </div>
  );
}
