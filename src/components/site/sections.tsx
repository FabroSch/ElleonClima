import {
  AirVent,
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  Check,
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  Phone,
  SlidersHorizontal,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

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
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal key={service.title} delay={index * 100} className="h-full">
                <article className="group relative flex h-full min-h-[350px] flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10 sm:p-7">
                  <div className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-cyan/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-brand/15" />
                  <div className="relative flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-cyan shadow-lg shadow-navy/15 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
                      <Icon className="size-7" strokeWidth={1.6} />
                    </span>
                    <span className="text-sm font-semibold tracking-[0.2em] text-muted-foreground/60">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="relative mt-8 text-xl font-semibold leading-snug tracking-tight">{service.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  <ul className="relative mt-auto grid gap-2.5 pt-6 text-sm">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-brand"><Check className="size-3" /></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-cyan to-brand transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="nosotros" className={`${section} bg-transparent`}>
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
          <dl className="mt-9 grid gap-3 sm:grid-cols-3">
            {about.values.map((value) => (
              <div key={value.title} className="group rounded-2xl border border-border bg-background p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 sm:p-5">
                <dt className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">{value.title}</dt>
                <span aria-hidden="true" className="mt-3 block h-1.5 w-12 rounded-full bg-gradient-to-r from-cyan to-brand transition-all duration-300 group-hover:w-16" />
                <dd className="mt-3 text-[15px] leading-relaxed font-semibold text-foreground/80 sm:text-base">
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
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.items.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={(index % 3) * 80}>
                <figure className="group relative isolate overflow-hidden rounded-2xl bg-navy shadow-sm">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071a2d]/95 via-[#071a2d]/15 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-500 group-hover:translate-y-0 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-cyan uppercase backdrop-blur-sm">{item.tag}</span>
                    <h3 className="mt-3 text-lg font-semibold leading-tight">{item.title}</h3>
                    <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/80">{item.description}</p>
                  </figcaption>
                  <span className="pointer-events-none absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/35 bg-black/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <ArrowRight className="-rotate-45 size-4" />
                  </span>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProcessScene({ step }: { step: number }) {
  return (
    <svg key={step} viewBox="0 0 520 260" role="img" aria-label={"Ilustración animada del paso " + (step + 1)} className="process-scene mx-auto block w-full max-w-2xl">
      <defs>
        <linearGradient id="sceneBlue" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#79e3ff" />
          <stop offset="100%" stopColor="#4a9ed5" />
        </linearGradient>
      </defs>
      <circle cx="260" cy="130" r="104" fill="#123653" opacity=".55" />
      <circle cx="260" cy="130" r="78" fill="none" stroke="#6bd8f3" strokeOpacity=".16" strokeDasharray="4 9" />
      {step === 0 && (
        <g className="scene-float">
          <path d="M142 113 260 40l118 73v99H142z" fill="#183f60" stroke="#8abbd4" strokeWidth="2" />
          <path d="M222 212v-62h76v62" fill="#0c2943" stroke="#8abbd4" strokeWidth="2" />
          <rect x="184" y="98" width="152" height="28" rx="14" fill="#eaf8ff" />
          <path d="M201 112h118" stroke="#a9c5d5" strokeWidth="3" strokeLinecap="round" />
          <path d="M328 69h72a18 18 0 0 1 18 18v22a18 18 0 0 1-18 18h-20l-17 16v-16h-35a18 18 0 0 1-18-18V87a18 18 0 0 1 18-18Z" fill="url(#sceneBlue)" />
          <circle cx="350" cy="98" r="4" fill="#0b2943" /><circle cx="370" cy="98" r="4" fill="#0b2943" /><circle cx="390" cy="98" r="4" fill="#0b2943" />
          <path d="M160 180h-26m26 12h-18M360 180h26m-26 12h18" stroke="#79e3ff" strokeWidth="3" strokeLinecap="round" className="scene-flow" />
          <g className="scene-pulse">
            <rect x="398" y="165" width="66" height="48" rx="8" fill="#183f60" stroke="#8abbd4" strokeWidth="2" />
            <circle cx="431" cy="189" r="15" fill="none" stroke="#79e3ff" strokeWidth="2" />
            <path d="M431 174v30m-15-15h30" stroke="#79e3ff" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      )}
      {step === 1 && (
        <g>
          <g className="scene-float">
            <path d="M92 205v-48q0-30 30-30h42q30 0 30 30v48" fill="#183f60" stroke="#8abbd4" strokeWidth="2" />
            <circle cx="143" cy="91" r="28" fill="#d9a77d" />
            <path d="M116 88q2-31 29-31 25 0 27 30-12-10-28-10-16 0-28 11" fill="#102b43" />
            <path d="M121 120h44l18 84h-80z" fill="#167bc0" stroke="#79dff7" strokeWidth="2" />
            <path d="M130 139h25" stroke="#eaf8ff" strokeWidth="3" strokeLinecap="round" />
            <image href={brand.symbolSrc} x="132" y="146" width="22" height="25" preserveAspectRatio="xMidYMid meet" />
            <path d="M118 151 91 179m62-28 23 25" stroke="#d9a77d" strokeWidth="12" strokeLinecap="round" />
            <path d="M124 204v28m36-28v28" stroke="#102b43" strokeWidth="13" strokeLinecap="round" />
            <text x="143" y="248" fill="#45b5ed" fontSize="11" textAnchor="middle">INSTALADOR</text>
          </g>
          <g className="scene-float" style={{ animationDelay: ".45s" }}>
            <path d="M332 205v-42q0-29 29-29h38q29 0 29 29v42" fill="#183f60" stroke="#8abbd4" strokeWidth="2" />
            <circle cx="379" cy="99" r="27" fill="#d9a77d" />
            <path d="M353 94q4-27 27-27 23 0 26 26-15-9-27-9-15 0-26 10" fill="#25364a" />
            <path d="M355 129h48l19 75h-86z" fill="#eaf8ff" stroke="#8abbd4" strokeWidth="2" />
            <path d="M365 204v28m30-28v28" stroke="#102b43" strokeWidth="13" strokeLinecap="round" />
            <path d="M357 151 334 173m46-22 22 22" stroke="#d9a77d" strokeWidth="11" strokeLinecap="round" />
            <text x="379" y="248" fill="#45b5ed" fontSize="11" textAnchor="middle">CLIENTE</text>
          </g>
          <path d="M204 94q18-17 37 0m-37 18q18-17 37 0" fill="none" stroke="#79e3ff" strokeWidth="3" strokeLinecap="round" className="scene-flow" />
          <path d="M239 82h35a12 12 0 0 1 12 12v15a12 12 0 0 1-12 12h-9l-10 9v-9h-16a12 12 0 0 1-12-12V94a12 12 0 0 1 12-12Z" fill="#245477" stroke="#79e3ff" strokeWidth="1.5" />
          <circle cx="252" cy="102" r="2.5" fill="#eaf8ff" /><circle cx="264" cy="102" r="2.5" fill="#eaf8ff" /><circle cx="276" cy="102" r="2.5" fill="#eaf8ff" />
        </g>
      )}
      {step === 2 && (
        <g className="scene-float">
          <path d="M170 43h145l42 42v133H170z" fill="#183f60" stroke="#8abbd4" strokeWidth="2" />
          <path d="M315 43v43h42" fill="#245477" stroke="#8abbd4" strokeWidth="2" />
          <path d="M198 112h126M198 139h104M198 166h115" stroke="#a9c5d5" strokeWidth="5" strokeLinecap="round" />
          <circle cx="202" cy="84" r="13" fill="#79e3ff" />
          <path d="m196 84 4 4 8-9" fill="none" stroke="#0b2943" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="282" y="178" width="48" height="22" rx="11" fill="#79e3ff" />
          <text x="306" y="193" fontSize="10" fontWeight="700" fill="#0b2943" textAnchor="middle">OK</text>
        </g>
      )}
      {step === 3 && (
        <g>
          <g className="scene-float">
            <rect x="70" y="65" width="160" height="38" rx="12" fill="#eaf8ff" stroke="#8abbd4" strokeWidth="2" />
            <path d="M85 94h130" stroke="#a9c5d5" strokeWidth="3" strokeLinecap="round" />
            <text x="150" y="55" fill="#45b5ed" fontSize="11" textAnchor="middle">UNIDAD INTERIOR</text>
          </g>
          <g className="scene-float" style={{ animationDelay: ".5s" }}>
            <rect x="310" y="74" width="132" height="132" rx="18" fill="#183f60" stroke="#8abbd4" strokeWidth="2" />
            <circle cx="376" cy="139" r="43" fill="none" stroke="#b9d8e8" strokeWidth="3" />
            <circle cx="376" cy="139" r="7" fill="#79dff7" />
            <path d="M376 132c-17-31-5-38 5-33 10 5 4 22 2 34M383 139c31-17 38-5 33 5-5 10-22 4-34 2M376 146c17 31 5 38-5 33-10-5-4-22-2-34M369 139c-31 17-38 5-33-5 5-10 22-4 34-2" fill="#79dff7" />
            <text x="376" y="225" fill="#45b5ed" fontSize="11" textAnchor="middle">UNIDAD EXTERIOR</text>
          </g>
          <path className="scene-flow" d="M230 85h38q20 0 20 20v40q0 20 20 20h2" fill="none" stroke="#79e3ff" strokeWidth="4" strokeLinecap="round" />
          <path className="scene-flow" d="M230 97h24q12 0 12 12v26q0 12 12 12h32" fill="none" stroke="#d4f4ff" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

    </svg>
  );
}

export function Process() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % process.steps.length);
    }, 4800);
    return () => window.clearInterval(interval);
  }, []);

  const step = process.steps[activeStep];

  return (
    <section id="proceso" className={section + " overflow-hidden"}>
      <div className={container}>
        <Reveal>
          <Eyebrow>{process.eyebrow}</Eyebrow>
          <Heading>{process.title}</Heading>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Te acompañamos desde la primera consulta hasta la puesta en marcha de tu instalación.</p>
        </Reveal>
        <Reveal className="mt-12 sm:mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-gradient-to-br from-white/95 via-sky-50/90 to-cyan-100/70 px-5 py-8 shadow-xl shadow-sky-900/5 sm:px-10 sm:py-10">
            <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-cyan/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-brand/10 blur-3xl" />
            <div className="relative z-10 grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold tracking-[0.2em] text-brand">PASO {String(activeStep + 1).padStart(2, "0")}</span>
                  <span className="h-px flex-1 bg-navy/15" />
                  <span className="text-xs text-muted-foreground">04 / 04</span>
                </div>
                <h3 key={step.title} className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">{step.title}</h3>
                <p key={step.text} className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{step.text}</p>
                <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-navy/10">
                  <div className="process-progress h-full rounded-full bg-gradient-to-r from-cyan to-brand" style={{ width: (((activeStep + 1) / process.steps.length) * 100) + "%" }} />
                </div>
                <div className="mt-6 grid grid-cols-4 gap-2">
                  {process.steps.map((item, index) => (
                    <button key={item.title} type="button" onClick={() => setActiveStep(index)} aria-label={"Ver paso " + (index + 1) + ": " + item.title} aria-current={activeStep === index ? "step" : undefined} className={"rounded-xl border px-2 py-3 text-left transition-all duration-300 " + (activeStep === index ? "border-brand/40 bg-brand/10 text-brand" : "border-slate-300 bg-white/60 text-muted-foreground hover:border-brand/40 hover:text-foreground")}>
                      <span className="block text-xs font-bold">{String(index + 1).padStart(2, "0")}</span>
                      <span className="mt-1 hidden text-[10px] leading-tight sm:block">{["Consulta", "Visita", "Propuesta", "Instalación"][index]}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative flex min-h-[240px] items-center justify-center rounded-2xl border border-sky-200/70 bg-white/55 px-2 py-4 sm:min-h-[290px]">
                <ProcessScene step={activeStep} />
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold tracking-[0.2em] text-brand/70 uppercase">ElLeon Clima · Málaga</span>
              </div>
            </div>
          </div>
        </Reveal>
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

/** Google reviews widget supplied by Elfsight. */
export function GoogleReviews() {
  useEffect(() => {
    const scriptId = "elfsight-platform-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section id="opiniones" className={section}>
      <div className={container}>
        <Reveal>
          <Eyebrow>Opiniones de nuestros clientes</Eyebrow>
          <Heading>La confianza de quienes ya nos eligieron.</Heading>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Conocé las experiencias de clientes que confiaron en ElLeon Clima para sus instalaciones y servicios de climatización.
          </p>
        </Reveal>
        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-6">
          <div
            className="elfsight-app-cb2f19c7-47e0-48ad-be5b-009d127cf7ac"
            data-elfsight-app-lazy
          />
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="https://g.page/r/CU6tIl9AvbyzEBI/review"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <span aria-hidden="true" className="text-base text-amber-300">★</span>
            Dejar una reseña en Google
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const whatsappUrl = `https://wa.me/${contact.whatsapp}`;
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#087BCB] via-[#075A9D] to-[#07182D] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 size-[28rem] rounded-full bg-cyan/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-1/4 size-[26rem] rounded-full bg-white/10 blur-3xl" />
      <div className={`${container} relative grid gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-5">
          <a href="#inicio" aria-label={`${brand.name}, inicio`} className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1">
            <img src={brand.symbolSrc} alt="" width={64} height={64} className="size-12 object-contain" />
            <img src={brand.wordmarkSrc} alt={brand.name} width={909} height={221} className="h-9 w-auto max-w-[190px] object-contain" />
          </a>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-white/80">{footer.note}</p>
          <p className="mt-3 text-sm font-semibold tracking-wide text-cyan">Climatización profesional · Málaga</p>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-extrabold tracking-[0.16em] text-cyan uppercase">Explorá la web</h2>
          <nav aria-label="Navegación del pie" className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-white/80">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="w-fit transition-colors hover:text-white">{item.label}</a>
            ))}
          </nav>
        </div>
        <div className="lg:col-span-4">
          <h2 className="text-sm font-extrabold tracking-[0.16em] text-cyan uppercase">Hablemos de tu proyecto</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">Contanos qué necesitás y te ayudamos a encontrar la solución de climatización adecuada.</p>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm">
            <a href={`tel:${contact.phone.replaceAll(" ", "")}`} className="inline-flex items-center gap-3 transition-colors hover:text-cyan"><span className="flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan"><Phone className="size-4" /></span>{contact.phone}</a>
            {contact.email && <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 transition-colors hover:text-cyan"><span className="flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan"><Mail className="size-4" /></span>{contact.email}</a>}
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 transition-colors hover:text-cyan"><span className="flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan"><MessageCircle className="size-4" /></span>Escribinos por WhatsApp</a>
            <a href="https://www.instagram.com/elleonclima/" target="_blank" rel="noreferrer" aria-label="Instagram de ElLeon Clima" className="inline-flex items-center gap-3 transition-colors hover:text-cyan"><span className="flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan"><Instagram className="size-4" /></span>Instagram</a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/15">
        <div className={`${container} flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between`}>
          <p>© {new Date().getFullYear()} {brand.name}. Todos los derechos reservados.</p>
          <a href="#inicio" className="font-semibold tracking-wide transition-colors hover:text-white">Volver arriba ↑</a>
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
      aria-label="Contactar con ElLeon Clima por WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#25D366] px-0 text-white shadow-lg transition-all duration-300 hover:w-44 hover:shadow-xl focus-visible:w-44 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <span className="absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 group-hover:justify-start group-hover:pl-4 group-focus-visible:justify-start group-focus-visible:pl-4">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 shrink-0" fill="none">
          <path d="M16 3.5a12 12 0 0 0-10.2 18.3L4.2 27.8l6.2-1.6A12 12 0 1 0 16 3.5Z" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M12.1 10.2c-.4-.8-.8-.8-1.2-.8h-.9c-.3 0-.8.1-1.2.6-.4.5-1.5 1.5-1.5 3.6s1.5 4.1 1.7 4.4c.2.3 2.9 4.6 7.1 6.2 3.5 1.4 4.2 1.1 5 .9.8-.1 2.5-1 2.8-2 .4-1 .4-1.8.2-2-.1-.2-.4-.3-.9-.5l-2.7-1.3c-.4-.2-.7-.3-1 .2-.3.5-1.1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-1.9-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8l.7-.8c.2-.2.3-.4.5-.7.1-.3.1-.5 0-.7l-1.2-2.8Z" fill="white" transform="translate(5 4) scale(.72)" />
        </svg>
      </span>
      <span className="absolute left-[3.5rem] z-10 whitespace-nowrap text-sm font-bold opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">Contactanos</span>
    </a>
  );
}
