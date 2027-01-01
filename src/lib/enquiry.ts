export type Enquiry = { topic: string; location?: string; details?: string };

export function enquiryMessage({ topic, location, details }: Enquiry): string {
  return [
    "Hello SMARTTECHLICS, I would like a quote.",
    `I am interested in: ${topic}`,
    location?.trim() && `My location: ${location.trim()}`,
    details?.trim() && `Details: ${details.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export const whatsappUrl = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const smsUrl = (e164: string, message: string) => `sms:${e164}?body=${encodeURIComponent(message)}`;
