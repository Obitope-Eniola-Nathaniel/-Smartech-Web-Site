import { describe, expect, it } from "vitest";
import { enquiryMessage, smsUrl, whatsappUrl } from "../../src/lib/enquiry";

describe("enquiry messages", () => {
  it("includes only the fields the customer filled in", () => {
    expect(enquiryMessage({ topic: "Batteries", location: "  " })).toBe(
      "Hello SMARTTECHLICS, I would like a quote.\nI am interested in: Batteries",
    );
    expect(enquiryMessage({ topic: "Inverters", location: "Ikorodu", details: "2 fans" })).toContain(
      "My location: Ikorodu\nDetails: 2 fans",
    );
  });

  it("encodes links so punctuation and line breaks survive", () => {
    const message = "Fridge & fan\n#2";
    expect(new URL(whatsappUrl("2348000000000", message)).searchParams.get("text")).toBe(message);
    expect(smsUrl("+2347080758184", message)).toBe("sms:+2347080758184?body=Fridge%20%26%20fan%0A%232");
  });
});
