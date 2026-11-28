export type QuoteChannels = { whatsapp: string; email: string };

export type QuoteRequest = {
  name: string;
  reply: string;
  service: string;
  location: string;
  message: string;
};

export function buildQuoteMessage(request: QuoteRequest): string {
  const lines = [
    "Solicitud de presupuesto",
    `Nombre: ${request.name}`,
    `Contacto: ${request.reply}`,
    `Servicio: ${request.service}`,
  ];
  if (request.location.trim()) lines.push(`Localidad: ${request.location.trim()}`);
  if (request.message.trim()) lines.push("", request.message.trim());
  return lines.join("\n");
}

/**
 * Where a quote request goes: WhatsApp first, then email.
 * Returns null when no channel is configured, so the form can say so instead of pretending to send.
 */
export function buildQuoteLink(channels: QuoteChannels, request: QuoteRequest): string | null {
  const text = buildQuoteMessage(request);
  const whatsapp = channels.whatsapp.replace(/\D/g, "");
  if (whatsapp) return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
  const email = channels.email.trim();
  if (email) {
    return `mailto:${email}?subject=${encodeURIComponent("Solicitud de presupuesto")}&body=${encodeURIComponent(text)}`;
  }
  return null;
}
