import { useEffect, useRef } from "react";
import { contact } from "@/content/site";

declare global {
  interface Window {
    L?: any;
  }
}

const coverageGroups = [
  {
    name: "Costa del Sol",
    color: "#18BCE8",
    places: [
      { name: "Manilva", lat: 36.376, lng: -5.250 },
      { name: "Casares", lat: 36.445, lng: -5.274 },
      { name: "Estepona", lat: 36.427, lng: -5.145 },
      { name: "Marbella", lat: 36.510, lng: -4.885 },
      { name: "Mijas", lat: 36.595, lng: -4.637 },
      { name: "Fuengirola", lat: 36.539, lng: -4.624 },
      { name: "Benalmádena", lat: 36.598, lng: -4.516 },
      { name: "Torremolinos", lat: 36.621, lng: -4.499 },
    ],
  },
  {
    name: "Málaga y Axarquía",
    color: "#F5A623",
    places: [
      { name: "Málaga capital", lat: 36.721, lng: -4.421 },
      { name: "Rincón de la Victoria", lat: 36.716, lng: -4.275 },
      { name: "Vélez-Málaga", lat: 36.781, lng: -4.101 },
      { name: "Algarrobo", lat: 36.773, lng: -4.039 },
      { name: "Torrox", lat: 36.758, lng: -3.952 },
      { name: "Nerja", lat: 36.745, lng: -3.876 },
    ],
  },
];

const allPlaces = coverageGroups.flatMap((group) =>
  group.places.map((place) => ({ ...place, group: group.name, color: group.color })),
);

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
        maxZoom: 18,
      }).addTo(map);

      allPlaces.forEach((place) => {
        const markerIcon = L.divIcon({
          className: "coverage-map-marker-wrap",
          html: '<span class="coverage-map-marker" style="--marker-color:' + place.color + '"></span>',
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });
        const message = encodeURIComponent(
          "Hola, quisiera solicitar un servicio de climatización en " + place.name + ".",
        );
        const whatsappUrl = "https://wa.me/" + contact.whatsapp + "?text=" + message;
        const popup = '<div class="coverage-map-popup">' +
          '<strong>' + place.name + '</strong>' +
          '<span>' + place.group + '</span>' +
          '<a href="' + whatsappUrl + '" target="_blank" rel="noreferrer">Solicitar servicio por WhatsApp</a>' +
          '</div>';

        L.marker([place.lat, place.lng], { icon: markerIcon })
          .addTo(map)
          .bindPopup(popup);
      });

      map.fitBounds(L.latLngBounds(allPlaces.map((place) => [place.lat, place.lng])), {
        padding: [28, 28],
      });
    };

    loadMap().catch((error) => console.error(error));

    return () => {
      cancelled = true;
      if (map) map.remove();
    };
  }, []);

  return (
    <section id="mapa-cobertura" className="scroll-mt-14 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
    <div className="coverage-map-shell">
      <div className="coverage-map-heading">
        <p>Áreas de cobertura</p>
        <span>Seleccioná una localidad para consultar por tu instalación</span>
      </div>
      <div className="coverage-map-legend">
        {coverageGroups.map((group) => (
          <div className="coverage-map-legend-item" key={group.name}>
            <span style={{ backgroundColor: group.color }} />
            <strong>{group.name}</strong>
            <small>{group.places.length} localidades</small>
          </div>
        ))}
      </div>
      <div
        ref={mapElement}
        className="coverage-map-canvas"
        role="application"
        aria-label="Mapa interactivo de las zonas de cobertura de EL LEON CLIMA en Málaga y Costa del Sol"
      />
      <style>{`
        .coverage-map-shell {
          overflow: hidden;
          border: 1px solid oklch(0.905 0.014 250);
          border-radius: 24px;
          background: white;
          box-shadow: 0 18px 50px rgba(7, 24, 45, .08);
        }
        .coverage-map-heading { padding: 26px 28px 14px; }
        .coverage-map-heading p {
          margin: 0;
          color: #07182D;
          font-size: 18px;
          font-weight: 700;
        }
        .coverage-map-heading span {
          display: block;
          margin-top: 5px;
          color: #64748b;
          font-size: 13px;
        }
        .coverage-map-legend {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          padding: 0 28px 18px;
        }
        .coverage-map-legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #e2e8f0;
          border-radius: 999px;
          padding: 8px 12px;
          color: #07182D;
          font-size: 12px;
        }
        .coverage-map-legend-item span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }
        .coverage-map-legend-item small { color: #64748b; }
        .coverage-map-canvas { width: 100%; height: 480px; background: #eaf3f7; z-index: 0; }
        .coverage-map-marker-wrap { background: transparent; border: 0; }
        .coverage-map-marker {
          display: block;
          width: 16px;
          height: 16px;
          border: 3px solid white;
          border-radius: 50%;
          background: var(--marker-color);
          box-shadow: 0 2px 10px rgba(7, 24, 45, .4);
        }
        .coverage-map-popup { display: grid; gap: 5px; min-width: 190px; color: #07182D; }
        .coverage-map-popup strong { font-size: 15px; }
        .coverage-map-popup span { color: #64748b; font-size: 12px; }
        .coverage-map-popup a {
          display: inline-block;
          margin-top: 7px;
          border-radius: 999px;
          background: #07182D;
          padding: 9px 13px;
          color: white !important;
          text-align: center;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
        }
        .coverage-map-popup a:hover { background: #087BCB; }
        @media (max-width: 640px) {
          .coverage-map-heading { padding: 22px 18px 12px; }
          .coverage-map-legend { padding: 0 18px 16px; }
          .coverage-map-canvas { height: 390px; }
          .coverage-map-legend-item { gap: 6px; padding: 7px 10px; }
        }
      `}</style>
    </div>
      </div>
    </section>
  );
}
