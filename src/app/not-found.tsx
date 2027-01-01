import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page section">
      <h1 className="h2">We could not find that page.</h1>
      <p className="mt-4 text-muted">It may have moved, or the address may be mistyped.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/products" className="btn btn-outline">
          Browse Products
        </Link>
        <Link href="/contact" className="btn btn-outline">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
