"use client";

import { useEffect, useState } from "react";
import { business } from "../../../content/business";
import { enquiryTopics } from "../../../content/products";
import { enquiryMessage, smsUrl, whatsappUrl } from "../../lib/enquiry";

const field = "mt-1.5 w-full rounded-control border border-control bg-white px-3 py-3 text-base text-ink";

export function Quote() {
  const [topic, setTopic] = useState<string>(enquiryTopics[0]);
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState("");

  // Links elsewhere on the page carry data-topic, so the panel opens on what the visitor clicked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const chosen = (e.target as Element).closest<HTMLElement>("[data-topic]")?.dataset.topic;
      if (chosen) setTopic(chosen);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const message = enquiryMessage({ topic, location, details });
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
            Ready for a brighter tomorrow?
          </h2>
          <p className="mt-4 max-w-lg text-muted">
            Speak with us about your energy needs and discover the right solution for your home or business.
          </p>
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
        </div>

        <form className="rounded-card border border-border bg-grey-50 p-5 sm:p-8" onSubmit={(e) => e.preventDefault()}>
          <h3 className="h3">Request a quote</h3>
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
            Your area <span className="font-normal text-muted">(optional)</span>
            <input className={field} value={location} onChange={(e) => setLocation(e.target.value)} maxLength={80} autoComplete="address-level2" />
          </label>
          <label className="mt-4 block text-sm font-medium">
            Anything we should know? <span className="font-normal text-muted">(optional)</span>
            <textarea className={field} rows={3} value={details} onChange={(e) => setDetails(e.target.value)} maxLength={400} placeholder="For example: 1 fridge, 3 fans, 10 bulbs" />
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
          <p role="status" className="mt-3 min-h-5 text-sm text-green-700">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
