// DRAFT legal text describing what the website actually does today. Needs the business owner's approval
// (ideally with legal advice) before launch. Update it whenever forms, analytics or hosting change.
export const legalApproved = false;

export type LegalSection = { heading: string; body: string[] };

export const privacy: LegalSection[] = [
  {
    heading: "Who we are",
    body: ["SMARTTECHLICS SERVICES, 2 Adeyiga Street, Benson B/Stop, Ikorodu, Lagos State, Nigeria. You can reach us on 0708 075 8184 or 0810 176 1130."],
  },
  {
    heading: "What this website collects",
    body: [
      "This website has no accounts and no payment facility. It does not set cookies and does not use advertising or analytics tracking.",
      "The quote panel builds a message inside your browser. The website does not receive or store what you type. Your details reach us only if you choose to send the message, or if you call us.",
      "Our hosting provider (currently Vercel) processes technical information such as your IP address, browser type and the pages requested (including a product chosen through a link), in order to deliver and protect the website. This may happen outside Nigeria.",
    ],
  },
  {
    heading: "When you contact us",
    body: [
      "If you call or message us we receive your phone number and whatever you tell us, such as your name, area and power needs. We use it to answer you, prepare quotations and arrange any work you ask for.",
      "Calls, text messages and WhatsApp are also handled by your network or by WhatsApp under their own terms.",
      "We do not sell your information. We keep it only as long as we need it for your enquiry, any work that follows, and legal or accounting duties.",
    ],
  },
  {
    heading: "Links to other services",
    body: ["Our map link opens Google Maps, which has its own privacy policy."],
  },
  {
    heading: "Your choices and rights",
    body: [
      "Under the Nigeria Data Protection Act 2023 you may ask to see the information we hold about you, have it corrected or deleted, or object to how we use it. Contact us using the details above.",
      "You may also complain to the Nigeria Data Protection Commission.",
    ],
  },
  { heading: "Changes", body: ["We will update this page when the website or our practices change."] },
];

export const terms: LegalSection[] = [
  {
    heading: "About this website",
    body: ["This website gives general information about the products and services of SMARTTECHLICS SERVICES. By using it you accept these terms."],
  },
  {
    heading: "Product information",
    body: [
      "Photographs may be illustrative and do not necessarily show the exact model supplied or work carried out by us.",
      "Models, specifications, prices and availability are confirmed when we quote. Nothing on this website is a binding offer.",
    ],
  },
  {
    heading: "Quotations and performance",
    body: [
      "A quotation states its own price, scope, payment, delivery, installation and warranty terms, and those apply to your order.",
      "What a solar or battery system can power, and for how long, depends on its design, how it is used, the weather and site conditions. General guidance on this website is not an engineering assessment.",
    ],
  },
  {
    heading: "Content and names",
    body: ["Our name, logo and website content may not be copied for commercial use without permission. Other brand names and images belong to their owners."],
  },
  { heading: "Governing law", body: ["These terms are governed by the laws of the Federal Republic of Nigeria."] },
];
