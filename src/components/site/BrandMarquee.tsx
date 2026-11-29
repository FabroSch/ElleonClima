import { useRef } from "react";
import type { PointerEvent } from "react";

const brands = [
  { name: "Daikin", src: "/images/daikin.png.png" },
  { name: "Mitsubishi Electric", src: "/images/mitsubishi-electric.png.png" },
  { name: "Fujitsu", src: "/images/fujitsu.png.png" },
  { name: "LG", src: "/images/lg.png.png" },
  { name: "Samsung", src: "/images/samsung.png.png" },
  { name: "Airzone", src: "/images/airzone.png.png" },
  { name: "Johnson", src: "/images/johnson.png.png" },
  { name: "Midea", src: "/images/midea.png.png" },
  { name: "SkyLuxe", src: "/images/skyluxe.png.png" },
  { name: "Haier", src: "/images/haier.png.png" },
  { name: "Toshiba", src: "/images/toshiba.png.png" },
];

export function BrandMarquee() {
  const repeatedBrands = [...brands, ...brands];
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    drag.current = { active: true, startX: event.clientX, scrollLeft: viewport.scrollLeft, moved: false };
    viewport.setPointerCapture(event.pointerId);
  };
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport || !drag.current.active) return;
    const distance = event.clientX - drag.current.startX;
    if (Math.abs(distance) > 4) drag.current.moved = true;
    if (drag.current.moved) viewport.scrollLeft = drag.current.scrollLeft - distance;
  };
  const stopDragging = () => { drag.current.active = false; };

  return (
    <section
      aria-label="Marcas de climatización con las que trabajamos"
      className="brand-marquee relative overflow-hidden border-y border-border/60 bg-white py-7"
    >
      <div className="mx-auto mb-5 max-w-7xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Trabajamos con las mejores marcas
        </p>
      </div>
      <div ref={viewportRef} className="brand-marquee__viewport" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={stopDragging} onPointerCancel={stopDragging} onLostPointerCapture={stopDragging} aria-label="Desliza para explorar las marcas">
        <div className="brand-marquee__track">
          {repeatedBrands.map((brand, index) => (
            <div
              aria-hidden={index >= brands.length}
              className="brand-marquee__item"
              key={`${brand.name}-${index}`}
            >
              <img
                alt={index < brands.length ? brand.name : ""}
                className="brand-marquee__logo"
                loading="lazy"
                src={brand.src}
                onError={(event) => { event.currentTarget.hidden = true; }}
              />
              <span className="brand-marquee__fallback">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .brand-marquee__viewport { overflow-x: auto; overflow-y: hidden; width: 100%; scrollbar-width: none; cursor: grab; touch-action: pan-y; -webkit-overflow-scrolling: touch; }
        .brand-marquee__viewport::-webkit-scrollbar { display: none; }
        .brand-marquee__viewport:active { cursor: grabbing; }
        .brand-marquee__track {
          display: flex;
          width: max-content;
          align-items: center;
          animation: brand-marquee-scroll 38s linear infinite;
        }
        .brand-marquee__item {
          position: relative;
          display: flex;
          width: 190px;
          height: 66px;
          flex: 0 0 190px;
          align-items: center;
          justify-content: center;
          padding: 0 22px;
        }
        .brand-marquee__logo {
          display: block;
          width: 100%;
          height: 56px;
          object-fit: contain;
          filter: none;
          opacity: .92;
          transition: opacity .2s ease;
        }
        .brand-marquee__item:hover .brand-marquee__logo { opacity: 1; }
        .brand-marquee__fallback {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          color: #263445;
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -.04em;
          opacity: 0;
          pointer-events: none;
        }
        .brand-marquee__item:has(.brand-marquee__logo[hidden]) .brand-marquee__fallback { opacity: 1; }
        @keyframes brand-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .brand-marquee__track { animation: none; }
        }
        @media (max-width: 640px) {
          .brand-marquee { padding-top: 22px; padding-bottom: 22px; }
          .brand-marquee__item { width: 160px; flex-basis: 160px; height: 62px; padding: 0 18px; }
          .brand-marquee__logo { height: 50px; }
        }
      `}</style>
    </section>
  );
}
