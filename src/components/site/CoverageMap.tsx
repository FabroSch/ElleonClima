import { useEffect, useRef } from "react";
import { contact } from "@/content/site";

declare global {
  interface Window {
    L?: any;
  }
}

const coveragePlaces = [
  "Manilva",
  "Casares",
  "Estepona",
  "Marbella",
  "Mijas",
  "Fuengirola",
  "Benalmádena",
  "Torremolinos",
  "Málaga",
  "Rincón de la Victoria",
  "Vélez-Málaga",
  "Algarrobo",
  "Torrox",
  "Nerja",
];

const normalizeName = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");

export function CoverageMap() {
  const mapElement = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: any;
    let cancelled = false;

    const loadMap = async () => {
      if (!document.querySelector('link[data-leaflet-css]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        link.dataset.leafletCss = "true";
        document.head.appendChild(link);
      }

      if (!window.L) {
        await new Promise<void>((resolve, reject) => {
          const existing = document.querySelector<HTMLScriptElement>('script[data-leaflet-js]');
          if (existing) {
            existing.addEventListener("load", () => resolve(), { once: true });
            existing.addEventListener("error", () => reject(new Error("No se pudo cargar el mapa")), { once: true });
            if (window.L) resolve();
            return;
          }
          const script = document.createElement("script");
          script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
          script.async = true;
          script.dataset.leafletJs = "true";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("No se pudo cargar el mapa"));
          document.body.appendChild(script);
        });
      }

      if (cancelled || !mapElement.current || !window.L) return;

      const L = window.L;
      map = L.map(mapElement.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView([36.67, -4.55], 9);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      const status = mapElement.current?.parentElement?.querySelector<HTMLElement>(".coverage-map-status");
      if (status) status.textContent = "Cargando límites municipales…";

      const namesSql = coveragePlaces.map((name) => "'" + name.replace(/'/g, "''") + "'").join(",");
      const params = new URLSearchParams({
        where: "NATLEVNAME = 'Municipio' AND NAMEUNIT IN (" + namesSql + ")",
        outFields: "NAMEUNIT,NATLEVNAME",
        returnGeometry: "true",
        outSR: "4326",
        f: "geojson",
      });
      const endpoint = "https://services1.arcgis.com/nCKYwcSONQTkPA4K/arcgis/rest/services/muni/FeatureServer/0/query?" + params.toString();
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error("No se pudieron descargar los límites municipales");
      const geojson = await response.json();
      if (cancelled) return;

      if (!geojson?.features?.length) {
        throw new Error("El servicio cartográfico no devolvió los municipios de cobertura");
      }

      const wantedNames = new Set(coveragePlaces.map(normalizeName));
      const features = geojson.features.filter((feature: any) => {
        const name = feature?.properties?.NAMEUNIT;
        return typeof name === "string" && wantedNames.has(normalizeName(name));
      });

      const whatsappLink = (name: string) => {
        const message = encodeURIComponent(
          "Hola, quisiera solicitar un servicio de climatización en " + name + ".",
        );
        return "https://wa.me/" + contact.whatsapp + "?text=" + message;
      };

      const boundaries = L.geoJSON(
        { ...geojson, features },
        {
          style: () => ({
            color: "#14558A",
            weight: 2,
            opacity: 1,
            fillColor: "#4A9ED8",
            fillOpacity: 0.62,
          }),
          onEachFeature: (feature: any, layer: any) => {
            const name = String(feature?.properties?.NAMEUNIT ?? "Localidad");
            const popup = '<div class="coverage-map-popup">' +
              '<strong>' + name + '</strong>' +
              '<span>Zona de cobertura de EL LEÓN CLIMA</span>' +
              '<a href="' + whatsappLink(name) + '" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>' +
              '</div>';
            layer.bindPopup(popup);
            layer.on({
              mouseover: (event: any) => {
                event.target.setStyle({
                  color: "#083B67",
                  weight: 3,
                  fillColor: "#1687D0",
                  fillOpacity: 0.82,
                });
                event.target.bringToFront();
              },
              mouseout: (event: any) => boundaries.resetStyle(event.target),
            });
          },
        },
      ).addTo(map);

      if (features.length) {
        map.fitBounds(boundaries.getBounds(), { padding: [24, 24] });
      }
      if (status) {
        status.textContent = features.length === coveragePlaces.length
          ? "Seleccioná un municipio para consultar por WhatsApp"
          : "Seleccioná una localidad para consultar por WhatsApp";
      }
    };

    loadMap().catch((error) => {
      console.error("Error al cargar el mapa de cobertura:", error);
      const status = mapElement.current?.parentElement?.querySelector<HTMLElement>(".coverage-map-status");
      if (status) status.textContent = "No se pudieron cargar los límites. Probá recargar la página.";
    });

    return () => {
      cancelled = true;
      if (map) map.remove();
    };
  }, []);

  return (
    <section id="zonas" className="scroll-mt-14 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="coverage-map-shell">
          <div className="coverage-map-heading">
            <p>Dónde trabajamos</p>
            <span>Explorá las zonas de servicio y seleccioná tu municipio.</span>
          </div>
          <div className="coverage-map-status" role="status" aria-live="polite">
            Preparando mapa…
          </div>
          <div
            ref={mapElement}
            className="coverage-map-canvas"
            role="application"
            aria-label="Mapa interactivo de los municipios de cobertura de EL LEÓN CLIMA en Málaga y Costa del Sol"
          />
          <div className="coverage-map-credit">
            Límites municipales: datos cartográficos basados en el IGN · BDLJE CC-BY 4.0
          </div>
          <div className="coverage-map-outside">
            <span>¿Tu localidad está fuera de estas zonas?</span>
            <a href={"https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent("Hola, quisiera consultar si realizan instalaciones fuera de la zona de cobertura indicada en el mapa.")} target="_blank" rel="noopener noreferrer">Consultar otra localidad <span aria-hidden="true">→</span></a>
          </div>
          <style>{`
            .coverage-map-shell {
              overflow: hidden;
              border: 1px solid #c9dff0;
              border-radius: 24px;
              background: #f3f9fe;
              box-shadow: 0 18px 50px rgba(7, 24, 45, .08);
            }
            .coverage-map-heading { padding: 26px 28px 10px; }
            .coverage-map-outside {
              display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
              gap: 12px; padding: 18px 26px 22px; background: #f3f9fe;
              color: #526b82; font-size: 13px;
            }
            .coverage-map-outside a {
              display: inline-flex; align-items: center; gap: 9px; border-radius: 999px;
              background: #087BCB; padding: 11px 17px; color: white; text-decoration: none;
              font-size: 12px; font-weight: 700; transition: background .2s, transform .2s;
            }
            .coverage-map-outside a:hover { background: #075b99; transform: translateY(-1px); }
            .coverage-map-heading p {
              margin: 0;
              color: #07182D;
              font-size: 18px;
              font-weight: 700;
            }
            .coverage-map-heading span {
              display: block;
              margin-top: 5px;
              color: #526b82;
              font-size: 13px;
            }
            .coverage-map-status {
              padding: 0 28px 14px;
              color: #14558A;
              font-size: 12px;
              font-weight: 600;
            }
            .coverage-map-canvas {
              width: 100%;
              height: 500px;
              background: #dceefa;
              z-index: 0;
            }
            .coverage-map-popup {
              display: grid;
              gap: 6px;
              min-width: 190px;
              color: #07182D;
            }
            .coverage-map-popup strong { font-size: 15px; }
            .coverage-map-popup span { color: #647b90; font-size: 12px; }
            .coverage-map-popup a {
              display: inline-block;
              margin-top: 7px;
              border-radius: 999px;
              background: #087BCB;
              padding: 10px 14px;
              color: white !important;
              text-align: center;
              text-decoration: none;
              font-size: 12px;
              font-weight: 700;
            }
            .coverage-map-popup a:hover { background: #075b99; }
            .coverage-map-credit {
              padding: 10px 16px;
              color: #71869a;
              background: #f3f9fe;
              font-size: 10px;
              text-align: right;
            }
            @media (max-width: 640px) {
              .coverage-map-heading { padding: 22px 18px 10px; }
              .coverage-map-outside { padding: 16px 18px 20px; }
              .coverage-map-status { padding: 0 18px 12px; }
              .coverage-map-canvas { height: 390px; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
