import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import {
  About,
  Areas,
  Contact,
  Faqs,
  Footer,
  Gallery,
  Hero,
  Process,
  Services,
} from "@/components/site/sections";

const title = "EL LEON CLIMA — Aire acondicionado por conductos, Airzone y split";
const description =
  "Instalación, mantenimiento y reparación de aire acondicionado: conductos, zonificación Airzone y equipos split en la Costa del Sol y Málaga. Solicita tu presupuesto.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Process />
        <Areas />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
