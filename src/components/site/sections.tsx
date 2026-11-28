import {
  AirVent,
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  Check,
  Mail,
  Instagram,
  MessageCircle,
  MapPin,
  Phone,
  SlidersHorizontal,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  about,
  areas,
  brand,
  contact,
  faqs,
  footer,
  gallery,
  hero,
  nav,
  process,
  quote,
  services,
  servicesIntro,
  trust,
  type ServiceIcon,
  type TrustIcon,
} from "@/content/site";

import { QuoteForm } from "./QuoteForm";
import { Reveal } from "./Reveal";

const container = "mx-auto max-w-6xl px-5 sm:px-8";
const section = "scroll-mt-14 py-20 sm:py-28";

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  conductos: AirVent,
  zonas: SlidersHorizontal,
  split: Wind,
  mantenimiento: CalendarCheck,
  reparaciones: Wrench,
};

function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase ${onDark ? "text-cyan" : "text-brand"}`}
    >
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
      {children}
    </h2>
  );
}

const trustIcons: Record<TrustIcon, LucideIcon> = {
  experiencia: Award,
  rite: BadgeCheck,
};

/** The two trust badges: years of experience and RITE certification. */
function TrustBadges({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {trust.map((item, index) => {
        const Icon = trustIcons[item.icon];
        return (
          <li key={item.headline}>
            <Reveal delay={index * 120} className="h-full">
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors duration-300 hover:border-brand/50 sm:p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="text-lg leading-snug font-bold tracking-tight sm:text-xl">
                    {item.headline}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="scroll-mt-14 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className={container}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {hero.lead}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-7 shadow-none">
                <a href="#contacto">
                  {hero.primaryCta}
                  <ArrowRight />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full bg-transparent px-7 shadow-none"
              >
                <a href="#servicios">{hero.secondaryCta}</a>
              </Button>
            </div>
          </div>
        </div>
        <TrustBadges className="mt-10 sm:mt-12" />
        <div className="mt-6 overflow-hidden rounded-2xl sm:rounded-3xl">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={1536}
            height={1024}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[2/1]"
          />
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicios" className={section}>
      <div className={container}>
        <Reveal>
          <Eyebrow>{servicesIntro.eyebrow}</Eyebrow>
          <Heading>{servicesIntro.title}</Heading>
        </Reveal>
        <ul className="mt-12 border-t border-border sm:mt-16">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li key={service.title} className="border-b border-border">
                <Reveal className="grid gap-5 py-9 lg:grid-cols-12 lg:gap-10 lg:py-11">
                  <div className="flex items-start gap-4 lg:col-span-5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-card text-brand ring-1 ring-border">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight">{service.title}</h3>
                    </div>
                  </div>
                  <p className="leading-relaxed text-muted-foreground lg:col-span-4">
                    {service.description}
                  </p>
                  <ul className="grid gap-2.5 text-sm lg:col-span-3">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="nosotros" className={`${section} bg-card`}>
      <div className={`${container} grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16`}>
        <Reveal className="lg:col-span-5">
          <img
            src={about.image}
            alt={about.imageAlt}
            width={1024}
            height={1536}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-2xl object-cover sm:rounded-3xl"
          />
        </Reveal>
        <Reveal className="lg:col-span-7">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <Heading>{about.title}</Heading>
          <div className="mt-6 grid max-w-xl gap-4 leading-relaxed text-muted-foreground">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <TrustBadges className="mt-9 [&_div.group]:bg-background" />
          <dl className="mt-9 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
            {about.values.map((value) => (
              <div key={value.title}>
                <dt className="font-semibold">{value.title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {value.text}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="proyectos" className={section}>
      <div className={container}>
        <Reveal>
          <Eyebrow>{gallery.eyebrow}</Eyebrow>
          <Heading>{gallery.title}</Heading>
          <p className="mt-4 max-w-xl text-muted-foreground">{gallery.lead}</p>
        </Reveal>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.items.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={(index % 3) * 80}>
                <figure className="group">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="min-w-0 font-medium">{item.title}</span>
                    <span className="shrink-0 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      {item.tag}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
        {gallery.isSample && (
          <p data-sample-note className="mt-10 text-sm text-muted-foreground">
            {gallery.sampleNote}
          </p>
        )}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="proceso" className={`${section} bg-navy text-navy-foreground`}>
      <div className={container}>
        <Reveal>
          <Eyebrow onDark>{process.eyebrow}</Eyebrow>
          <Heading>{process.title}</Heading>
        </Reveal>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {process.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 80} className="border-t border-navy-foreground/20 pt-6">
                <p className="text-sm font-medium text-cyan tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-foreground/70">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Areas() {
  const hasAreas = areas.list.length > 0;
  return (
    <section id="zonas" className={section}>
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-5">
          <Eyebrow>{areas.eyebrow}</Eyebrow>
          <Heading>{areas.title}</Heading>
        </Reveal>
        <Reveal className="lg:col-span-7 lg:pt-10">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            {hasAreas ? areas.listText : areas.emptyText}
          </p>
          {hasAreas && (
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {areas.list.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
                >
                  <MapPin className="size-3.5 text-brand" />
                  {area}
                </li>
              ))}
            </ul>
          )}
          <Button
            asChild
            variant="outline"
            className="mt-8 h-11 rounded-full bg-transparent px-6 shadow-none"
          >
            <a href="#contacto">
              {areas.cta}
              <ArrowRight />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export function Faqs() {
  return (
    <section id="preguntas" className={`${section} bg-card`}>
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-5">
          <Eyebrow>{faqs.eyebrow}</Eyebrow>
          <Heading>{faqs.title}</Heading>
        </Reveal>
        <Reveal className="lg:col-span-7">
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.items.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const channels = [
    contact.phone && {
      icon: Phone,
      label: contact.phone,
      href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    },
    contact.email && { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
  ].filter((channel) => typeof channel === "object");

  return (
    <section id="contacto" className={section}>
      <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-5">
          <Eyebrow>{quote.eyebrow}</Eyebrow>
          <Heading>{quote.title}</Heading>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            {quote.lead}
          </p>
          {(channels.length > 0 || contact.address || contact.hours) && (
            <ul className="mt-8 grid gap-3 text-sm">
              {channels.map((channel) => (
                <li key={channel.href}>
                  <a
                    href={channel.href}
                    className="flex items-center gap-3 font-medium hover:text-brand"
                  >
                    <channel.icon className="size-4 text-brand" />
                    {channel.label}
                  </a>
                </li>
              ))}
              {contact.address && (
                <li className="flex items-center gap-3">
                  <MapPin className="size-4 text-brand" />
                  {contact.address}
                </li>
              )}
              {contact.hours && <li className="text-muted-foreground">{contact.hours}</li>}
            </ul>
          )}
        </Reveal>
        <Reveal className="lg:col-span-7">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-9">
            <QuoteForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div
        className={`${container} flex flex-col gap-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between`}
      >
        <div>
          <p className="font-semibold tracking-[0.08em] text-foreground">{brand.name}</p>
          <p className="mt-1">{footer.note}</p>
        </div>
        <nav aria-label="Pie" className="flex flex-wrap gap-x-6 gap-y-2">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/elleonclima/" target="_blank" rel="noreferrer" aria-label="Instagram de EL LEON CLIMA" className="inline-flex items-center gap-2 hover:text-foreground">
            <Instagram className="size-4" /> Instagram
          </a>
          <p>© {new Date().getFullYear()} {brand.name}</p>
        </div>
      </div>
    </footer>
  );
}


/** Floating WhatsApp shortcut available throughout the site. */
export function FloatingWhatsApp() {
  const message = encodeURIComponent("Hola, quisiera solicitar información sobre vuestros servicios de climatización.");
  return (
    <a href={`https://wa.me/${contact.whatsapp}?text=${message}`} target="_blank" rel="noreferrer" aria-label="Contactar con EL LEON CLIMA por WhatsApp" className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]">
      <MessageCircle className="size-7" strokeWidth={2.2} />
    </a>
  );
}
