import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contact, quote } from "@/content/site";
import { buildQuoteLink } from "@/lib/quote";

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "opened" | "unconfigured">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "");
    const link = buildQuoteLink(
      { whatsapp: contact.whatsapp, email: contact.email },
      {
        name: read("name"),
        reply: read("reply"),
        service: read("service"),
        location: read("location"),
        message: read("message"),
      },
    );
    if (!link) {
      setStatus("unconfigured");
      return;
    }
    window.open(link, "_blank", "noopener");
    setStatus("opened");
  }

  const fieldClass = "h-11 border-input bg-card shadow-none";

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div className="grid gap-2">
        <Label htmlFor="quote-name">Nombre</Label>
        <Input
          id="quote-name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="quote-reply">Teléfono o email</Label>
        <Input id="quote-reply" name="reply" required maxLength={120} className={fieldClass} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="quote-service">Servicio</Label>
        <select
          id="quote-service"
          name="service"
          className="h-11 w-full min-w-0 rounded-md border border-input bg-card px-3 text-sm text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          {quote.serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="quote-location">Localidad</Label>
        <Input id="quote-location" name="location" maxLength={100} className={fieldClass} />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="quote-message">Cuéntanos qué necesitas</Label>
        <Textarea
          id="quote-message"
          name="message"
          rows={5}
          maxLength={1500}
          className="border-input bg-card shadow-none"
        />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" className="h-12 rounded-full px-8 shadow-none">
          {quote.submit}
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {status === "opened" && quote.opened}
          {status === "unconfigured" && quote.notConfigured}
        </p>
      </div>
    </form>
  );
}
