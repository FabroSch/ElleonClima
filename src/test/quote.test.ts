import { describe, expect, it } from "vitest";

import { buildQuoteLink } from "@/lib/quote";

const request = {
  name: "Ana",
  reply: "ana@example.com",
  service: "Mantenimiento",
  location: "",
  message: "Hola",
};

describe("buildQuoteLink", () => {
  it("returns null when no contact channel is configured", () => {
    expect(buildQuoteLink({ whatsapp: "", email: "" }, request)).toBeNull();
  });

  it("prefers WhatsApp over email", () => {
    const link = buildQuoteLink({ whatsapp: "+34 600 000 000", email: "a@b.es" }, request);
    expect(link?.startsWith("https://wa.me/34600000000?text=")).toBe(true);
  });

  it("falls back to email", () => {
    const link = buildQuoteLink({ whatsapp: "", email: "a@b.es" }, request);
    expect(link?.startsWith("mailto:a@b.es?subject=")).toBe(true);
  });
});
