import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { BrandMarquee } from "@/components/site/BrandMarquee";
import { CoverageMap } from "@/components/site/CoverageMap";
import {
  About,
  Contact,
  Faqs,
  Footer,
  FloatingWhatsApp,
  Gallery,
  GoogleReviews,
  Hero,
  Process,
  Services,
} from "@/components/site/sections";

const title = "ElLeon Clima — Aire acondicionado por conductos, Airzone y split";
const description =
  "Más de 20 años de experiencia y certificación RITE. Especialistas en aire acondicionado por conductos, Airzone, instalaciones, mantenimiento y reparación en la Costa del Sol y Málaga.";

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
        <BrandMarquee />
        <Gallery />
        <Process />
        <Services />
        <About />
        <GoogleReviews />
        <CoverageMap />
        <Faqs />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
