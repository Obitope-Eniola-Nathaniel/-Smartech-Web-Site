export type Enquiry = { name?: string; topic: string; location?: string; details?: string };

export function enquiryMessage({ name, topic, location, details }: Enquiry): string {
  return [
    "Hello SMARTTECHLICS, I would like a quote.",
    `I am interested in: ${topic}`,
    name?.trim() && `My name: ${name.trim()}`,
    location?.trim() && `My location: ${location.trim()}`,
    details?.trim() && `Details: ${details.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export const whatsappUrl = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const smsUrl = (e164: string, message: string) => `sms:${e164}?body=${encodeURIComponent(message)}`;

/** Link to the quote panel with the subject, and optionally an item reference, already chosen. */
export function enquiryHref(topic?: string, item?: string): string {
  const query = new URLSearchParams();
  if (topic) query.set("topic", topic);
  if (item) query.set("item", item);
  return `/contact${query.size ? `?${query}` : ""}#quote`;
}
