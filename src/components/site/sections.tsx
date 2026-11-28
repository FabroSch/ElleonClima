import {
  AirVent,
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  Check,
  Mail,
  Instagram,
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

      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="proceso" className={`${section} overflow-hidden bg-navy text-navy-foreground`}>
      <div className={container}>
        <Reveal className="mt-12 sm:mt-16">
          <div className="process-illustration relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b223b] px-5 py-8 sm:px-10 sm:py-10">
            <div className="relative z-10 mx-auto mb-5 max-w-2xl text-center">
              <Eyebrow onDark>{process.eyebrow}</Eyebrow>
              <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-balance sm:text-2xl">{process.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/65">Cada etapa cuenta para que el equipo funcione de forma eficiente y segura.</p>
            </div>
            <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
              <div className="absolute -top-24 left-1/4 size-64 rounded-full bg-cyan/20 blur-3xl" />
              <div className="absolute -right-16 -bottom-28 size-72 rounded-full bg-brand/30 blur-3xl" />
            </div>
            <svg viewBox="0 0 900 250" role="img" aria-label="Unidad interior y unidad exterior de aire acondicionado conectadas por tuberías" className="relative mx-auto block w-full max-w-4xl">
              <defs>
                <linearGradient id="processPipe" x1="0" x2="1">
                  <stop offset="0%" stopColor="#54c8e8" />
                  <stop offset="100%" stopColor="#7baee8" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="#d7e9f5" strokeWidth="2">
                <rect x="95" y="46" width="270" height="62" rx="18" fill="#163a5a" />
                <path d="M118 87h224" stroke="#6b879f" strokeWidth="1.5" />
                <path d="M128 62h195" stroke="#e6f4fb" strokeWidth="3" strokeLinecap="round" />
                <rect x="592" y="65" width="195" height="135" rx="18" fill="#163a5a" />
                <circle cx="690" cy="132" r="48" stroke="#8fb5ce" />
                <circle cx="690" cy="132" r="8" fill="#8fb5ce" />
                <path d="M690 124c-10-25-3-31 6-29 12 3 8 19 2 31M698 132c25-10 31-3 29 6-3 12-19 8-31 2M690 140c10 25 3 31-6 29-12-3-8-19-2-31M682 132c-25 10-31 3-29-6 3-12 19-8 31-2" fill="#8fb5ce" stroke="none" />
                <path d="M615 184h150" stroke="#6b879f" />
              </g>
              <path className="process-pipe" d="M365 77h85q24 0 24 24v66q0 24 24 24h94" fill="none" stroke="url(#processPipe)" strokeWidth="5" strokeLinecap="round" />
              <path className="process-pipe process-pipe-delay" d="M365 94h58q18 0 18 18v48q0 18 18 18h133" fill="none" stroke="#8fb5ce" strokeWidth="2" strokeLinecap="round" />
              <g fill="#c5e9f7" fontSize="13" fontFamily="Manrope, sans-serif" textAnchor="middle">
                <text x="230" y="137">UNIDAD INTERIOR</text>
                <text x="690" y="222">UNIDAD EXTERIOR</text>
              </g>
              <circle className="process-flow-dot" cx="365" cy="77" r="5" fill="#7ee7ff" />
              <circle className="process-flow-dot process-flow-dot-delay" cx="365" cy="94" r="4" fill="#ffffff" />
            </svg>
            <p className="relative mt-5 text-center text-xs tracking-[0.18em] text-cyan/80 uppercase">Conexión · Precisión · Puesta en marcha</p>
          <ol className="process-steps relative mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {process.steps.map((step, index) => (
            <li key={step.title} className="process-step rounded-xl bg-white/[0.035] p-3 sm:p-4" style={{ animationDelay: `${index * 0.45}s` }}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold tabular-nums text-cyan">{String(index + 1).padStart(2, "0")}</span>
                <span className="process-step-line h-px flex-1 bg-white/15" />
                <span className="size-2 rounded-full bg-cyan/70" />
              </div>
              <h3 className="mt-1 text-sm font-semibold leading-snug">{step.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-navy-foreground/65">{step.text}</p>
            </li>
          ))}
        </ol>
          </div>
        </Reveal>

        
      </div>
      <style>{`
        .process-pipe { stroke-dasharray: 12 12; animation: pipeFlow 3s linear infinite; }
        .process-pipe-delay { animation-duration: 4.5s; animation-direction: reverse; }
        .process-flow-dot { animation: flowDot 4s ease-in-out infinite; }
        .process-flow-dot-delay { animation-delay: 1.8s; }
        .process-step { opacity: 0; transform: translateY(14px); animation: processStepIn .8s ease-out forwards; }
        .process-step-line { transform-origin: left; animation: processLine 1.1s ease-out both; animation-delay: inherit; }
        @keyframes pipeFlow { to { stroke-dashoffset: -48; } }
        @keyframes flowDot { 0%, 100% { transform: translate(0,0); opacity: .4; } 50% { transform: translate(210px,110px); opacity: 1; } }
        @keyframes processStepIn { to { opacity: 1; transform: translateY(0); } }
        @keyframes processLine { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) {
          .process-pipe, .process-flow-dot, .process-step, .process-step-line { animation: none !important; opacity: 1; transform: none; }
        }
      `}</style>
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
    <a
      href={`https://wa.me/${contact.whatsapp}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar con EL LEON CLIMA por WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#25D366] px-4 text-white shadow-lg transition-all duration-300 hover:w-44 hover:justify-start hover:shadow-xl focus-visible:w-44 focus-visible:justify-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 shrink-0 fill-white opacity-100 transition-all duration-300 group-hover:left-4 group-hover:translate-x-0">
        <path d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.38L3.4 28.6l6.37-1.67A12.7 12.7 0 1 0 16.02 3.2Zm0 23.1c-1.9 0-3.77-.5-5.4-1.45l-.39-.23-3.78.99 1.01-3.68-.25-.4a10.5 10.5 0 1 1 8.81 4.77Zm5.77-7.86c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.84-1.59-1.88-1.78-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55l-.62-.01c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.33c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.62-.38Z" />
      </svg>
      <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">Contactanos</span>
    </a>
  );
}
