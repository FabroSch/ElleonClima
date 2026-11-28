import { useEffect, useRef } from "react";
import { contact } from "@/content/site";

declare global {
  interface Window {
    L?: any;
  }
}

const normalizeName = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");

const costaDelSol = [
  "Manilva", "Casares", "Estepona", "Benahavís", "Marbella", "Ojén", "Istán",
  "Mijas", "Fuengirola", "Benalmádena", "Torremolinos",
];

const malagaAxarquia = [
  "Málaga", "Rincón de la Victoria", "Totalán", "Moclinejo", "Macharaviaya", "Almáchar", "El Borge",
  "Vélez-Málaga", "Algarrobo", "Sayalonga", "Cómpeta", "Canillas de Albaida",
  "Árchez", "Salares", "Sedella", "Canillas de Aceituno", "Alcaucín", "Alfarnate", "Alfarnatejo",
  "Viñuela", "Periana", "Alfarnate", "Alfarnatejo", "Riogordo",
  "Colmenar", "Comares", "Cútar", "Benamargosa", "Benamocarra",
  "Iznate", "Arenas", "Torrox", "Nerja", "Frigiliana", "El Borge", "Almáchar",
];

const zoneFor = (name: string) => {
  const normalized = normalizeName(name);
  if (costaDelSol.some((place) => normalizeName(place) === normalized)) return "costa";
  if (malagaAxarquia.some((place) => normalizeName(place) === normalized)) return "axarquia";
  return "interior";
};

const zoneStyle: Record<string, { color: string; fillColor: string }> = {
  costa: { color: "#14558A", fillColor: "#4A9ED8" },
  axarquia: { color: "#087B91", fillColor: "#70C7D2" },
  interior: { color: "#526F9B", fillColor: "#A9BEDB" },
};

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
      }).setView([36.72, -4.55], 9);

      // Fondo gris claro de Esri: mantiene el estilo limpio sin depender de una API key.
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri — Sources: Esri, HERE, Garmin, USGS, Intermap, increment P Corp., NRCAN, Esri Japan, METI, Esri China (Hong Kong), OpenStreetMap contributors, and the GIS User Community",
        maxZoom: 16,
      }).addTo(map);

      const status = mapElement.current?.parentElement?.querySelector<HTMLElement>(".coverage-map-status");
      if (status) status.textContent = "Cargando los 103 municipios de Málaga…";

      // Servicio público de entidades territoriales (capa municipal, NUTS 3 Málaga = ES617).
      const params = new URLSearchParams({
        where: "CODNUT3 = 'ES617'",
        outFields: "NAMEUNIT,CODNUT3,CodINE",
        returnGeometry: "true",
        outSR: "4326",
        f: "geojson",
      });
      const endpoint = "https://mapas.fomento.gob.es/arcgis/rest/services/SIU/ENTIDADES_TERRITORIALES_EGRN/MapServer/4/query?" + params.toString();
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error("No se pudieron descargar los límites municipales");
      const geojson = await response.json();
      if (cancelled) return;

      if (!geojson?.features?.length) {
        throw new Error("El servicio cartográfico no devolvió los municipios de Málaga");
      }

      const whatsappLink = (name: string) => {
        const message = encodeURIComponent("Hola, quisiera solicitar un servicio de climatización en " + name + ".");
        return "https://wa.me/" + contact.whatsapp + "?text=" + message;
      };

      const boundaries = L.geoJSON(geojson, {
        style: (feature: any) => {
          const name = String(feature?.properties?.NAMEUNIT ?? "");
          const zone = zoneFor(name);
          return {
            color: zoneStyle[zone].color,
            weight: 1.35,
            opacity: 1,
            fillColor: zoneStyle[zone].fillColor,
            fillOpacity: 0.58,
          };
        },
        onEachFeature: (feature: any, layer: any) => {
          const name = String(feature?.properties?.NAMEUNIT ?? "Localidad");
          const zone = zoneFor(name);
          const zoneLabel = zone === "costa" ? "Costa del Sol" : zone === "axarquia" ? "Málaga y Axarquía" : "Interior de Málaga";
          const popup = '<div class="coverage-map-popup">' +
            '<strong>' + name + '</strong>' +
            '<span>' + zoneLabel + ' · EL LEÓN CLIMA</span>' +
            '<a href="' + whatsappLink(name) + '" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>' +
            '</div>';
          layer.bindPopup(popup);
          layer.bindTooltip(name, {
            permanent: true,
            direction: "center",
            className: "coverage-map-label",
            opacity: 1,
          });
          layer.on({
            mouseover: (event: any) => {
              event.target.setStyle({
                color: "#062F50",
                weight: 2.8,
                fillColor: "#1687D0",
                fillOpacity: 0.84,
              });
              event.target.bringToFront();
            },
            mouseout: (event: any) => boundaries.resetStyle(event.target),
          });
        },
      }).addTo(map);

      // Campanillas es un distrito de Málaga capital, no un municipio independiente.
      const campanillas = L.circleMarker([36.72, -4.55], {
        radius: 4,
        color: "#073B63",
        weight: 1.5,
        fillColor: "#FFFFFF",
        fillOpacity: 1,
      }).addTo(map);
      campanillas.bindTooltip("Campanillas", {
        permanent: true,
        direction: "right",
        className: "coverage-map-label coverage-map-label-district",
      });
      campanillas.bindPopup(
        '<div class="coverage-map-popup"><strong>Campanillas</strong><span>Distrito de Málaga capital</span><a href="' +
        whatsappLink("Campanillas, Málaga") +
        '" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a></div>',
      );

      map.fitBounds(boundaries.getBounds(), { padding: [24, 24], maxZoom: 9.4 });
      if (status) {
        status.textContent = geojson.features.length + " municipios · Seleccioná una localidad para consultar por WhatsApp";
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
          <div className="coverage-map-legend" aria-label="Zonas de cobertura">
            <span><i className="legend-costa" />Costa del Sol</span>
            <span><i className="legend-axarquia" />Málaga y Axarquía</span>
            <span><i className="legend-interior" />Interior de Málaga</span>
          </div>
          <div className="coverage-map-status" role="status" aria-live="polite">
            Preparando mapa…
          </div>
          <div
            ref={mapElement}
            className="coverage-map-canvas"
            role="application"
            aria-label="Mapa interactivo de los 103 municipios de Málaga y sus zonas de cobertura de EL LEÓN CLIMA"
          />
          <div className="coverage-map-credit">
            Límites municipales: Sistema de Información Urbana (entidades territoriales). Fondo cartográfico: CARTO / OpenStreetMap.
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
            .coverage-map-heading p { margin: 0; color: #07182D; font-size: 18px; font-weight: 700; }
            .coverage-map-heading span { display: block; margin-top: 5px; color: #526b82; font-size: 13px; }
            .coverage-map-legend {
              display: flex; flex-wrap: wrap; gap: 10px 20px; padding: 10px 28px 14px;
              color: #526b82; font-size: 11px; font-weight: 600;
            }
            .coverage-map-legend span { display: inline-flex; align-items: center; gap: 7px; }
            .coverage-map-legend i { width: 10px; height: 10px; display: inline-block; border-radius: 3px; }
            .legend-costa { background: #4A9ED8; }
            .legend-axarquia { background: #70C7D2; }
            .legend-interior { background: #A9BEDB; }
            .coverage-map-status { padding: 0 28px 14px; color: #14558A; font-size: 12px; font-weight: 600; }
            .coverage-map-canvas { width: 100%; height: 540px; background: #e8f3fa; z-index: 0; }
            .coverage-map-label {
              border: 0 !important; background: rgba(255,255,255,.82) !important;
              box-shadow: 0 1px 3px rgba(10,40,65,.16) !important; border-radius: 4px !important;
              color: #173c59 !important; font-size: 9px !important; font-weight: 700 !important;
              padding: 2px 4px !important; white-space: nowrap;
            }
            .coverage-map-label:before { display: none !important; }
            .coverage-map-label-district { color: #075b99 !important; font-size: 10px !important; }
            .coverage-map-popup { display: grid; gap: 6px; min-width: 190px; color: #07182D; }
            .coverage-map-popup strong { font-size: 15px; }
            .coverage-map-popup span { color: #647b90; font-size: 12px; }
            .coverage-map-popup a {
              display: inline-block; margin-top: 7px; border-radius: 999px; background: #087BCB;
              padding: 10px 14px; color: white !important; text-align: center; text-decoration: none;
              font-size: 12px; font-weight: 700;
            }
            .coverage-map-popup a:hover { background: #075b99; }
            .coverage-map-credit { padding: 10px 16px; color: #71869a; background: #f3f9fe; font-size: 10px; text-align: right; }
            .coverage-map-outside {
              display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
              gap: 12px; padding: 18px 26px 22px; background: #f3f9fe; color: #526b82; font-size: 13px;
            }
            .coverage-map-outside a {
              display: inline-flex; align-items: center; gap: 9px; border-radius: 999px;
              background: #087BCB; padding: 11px 17px; color: white; text-decoration: none;
              font-size: 12px; font-weight: 700; transition: background .2s, transform .2s;
            }
            .coverage-map-outside a:hover { background: #075b99; transform: translateY(-1px); }
            @media (max-width: 640px) {
              .coverage-map-heading { padding: 22px 18px 10px; }
              .coverage-map-legend { padding: 10px 18px 14px; gap: 8px 12px; font-size: 10px; }
              .coverage-map-status { padding: 0 18px 12px; }
              .coverage-map-canvas { height: 420px; }
              .coverage-map-outside { padding: 16px 18px 20px; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
