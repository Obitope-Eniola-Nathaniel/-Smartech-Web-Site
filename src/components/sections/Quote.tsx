"use client";

import { useEffect, useState } from "react";
import { business } from "../../../content/business";
import { enquiryTopics, getCategory, items } from "../../../content/catalogue";
import { enquiryMessage, smsUrl, whatsappUrl } from "../../lib/enquiry";

const field = "mt-1.5 w-full rounded-control border border-control bg-white px-3 py-3 text-base text-ink";

/** `products` carries only published ones, chosen on the server, so drafts never reach the browser. */
export function Quote({ products = [], onContactPage = false }: { products?: { slug: string; name: string; category: string }[]; onContactPage?: boolean }) {
  const [topic, setTopic] = useState<string>(enquiryTopics[0]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState("");

  // Arriving from a product or category link: /contact?topic=…&item=…
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const wanted = query.get("topic");
    if (wanted && enquiryTopics.includes(wanted)) setTopic(wanted);

    // Only references that exist in our own content are accepted into the message.
    const ref = query.get("item");
    const item = items.find((i) => i.ref === ref);
    const product = products.find((p) => p.slug === ref);
    const site = window.location.origin;
    if (item) {
      setTopic(getCategory(item.category)!.name);
      setDetails(`Item ${item.ref}: ${item.label} (${site}/products/${item.category}#${item.ref})`);
    } else if (product) {
      setTopic(getCategory(product.category)!.name);
      setDetails(`${product.name} (${site}/products/${product.category}/${product.slug})`);
    }
    // read the address once, on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Links elsewhere on the page carry data-topic, so the panel opens on what the visitor clicked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const chosen = (e.target as Element).closest<HTMLElement>("[data-topic]")?.dataset.topic;
      if (chosen) setTopic(chosen);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const message = enquiryMessage({ name, topic, location, details });
  const [primary] = business.phones;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Message copied.");
    } catch {
      setStatus("Copying is not available in this browser. Please call us instead.");
    }
  }

  return (
    <section id="quote" aria-labelledby="quote-title" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="quote-title" className="h2">
            {onContactPage ? "Request a quote" : "Ready for a brighter tomorrow?"}
          </h2>
          <p className="mt-4 max-w-lg text-muted">
            Speak with us about your energy needs and discover the right solution for your home or business.
          </p>
          {!onContactPage && (
          <>
          <h3 className="h3 mt-8">Call us</h3>
          <ul className="mt-4 flex flex-col gap-3 sm:flex-row">
            {business.phones.map((p) => (
              <li key={p.e164}>
                <a href={`tel:${p.e164}`} className="btn btn-outline w-full">
                  Call {p.display}
                </a>
              </li>
            ))}
          </ul>
          </>
          )}
        </div>

        <form className="rounded-card border border-border bg-grey-50 p-5 sm:p-8" onSubmit={(e) => e.preventDefault()}>
          <h3 className="h3">{onContactPage ? "Your message" : "Request a quote"}</h3>
          <p className="mt-2 text-sm text-muted">
            Prepare your message here, then send it from your own phone. Nothing is sent or stored by this website.
          </p>
          <label className="mt-5 block text-sm font-medium">
            What do you need?
            <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
              {enquiryTopics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 block text-sm font-medium">
            Your name <span className="font-normal text-muted">(optional)</span>
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" />
          </label>
          <label className="mt-4 block text-sm font-medium">
            Your area <span className="font-normal text-muted">(optional)</span>
            <input className={field} value={location} onChange={(e) => setLocation(e.target.value)} maxLength={80} autoComplete="address-level2" />
          </label>
          <label className="mt-4 block text-sm font-medium">
            Anything we should know? <span className="font-normal text-muted">(optional)</span>
            <textarea className={field} rows={3} value={details} onChange={(e) => setDetails(e.target.value)} maxLength={500} placeholder="For example: 1 fridge, 3 fans, 10 bulbs" />
          </label>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {business.whatsapp ? (
              <a href={whatsappUrl(business.whatsapp, message)} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Continue on WhatsApp
              </a>
            ) : (
              <a href={smsUrl(primary.e164, message)} className="btn btn-primary">
                Send as Text Message
              </a>
            )}
            <button type="button" className="btn btn-outline bg-white" onClick={copy}>
              Copy Message
            </button>
          </div>
          {!business.whatsapp && (
            <p className="mt-3 hidden text-sm text-muted pointer-fine:block">On a computer, copy the message and send it from your phone, or call us.</p>
          )}
          <p role="status" className="mt-3 min-h-5 text-sm text-green-700">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
