const brands = [
  { name: "Daikin", src: "/images/daikin.png" },
  { name: "Mitsubishi Electric", src: "/images/mitsubishi-electric.png" },
  { name: "Fujitsu", src: "/images/fujitsu.png" },
  { name: "LG", src: "/images/lg.png.png" },
  { name: "Samsung", src: "/images/samsung.png" },
  { name: "Airzone", src: "/images/airzone.png" },
  { name: "Johnson", src: "/images/johnson.png.png" },
  { name: "Midea", src: "/images/midea.png.png" },
  { name: "SkyLuxe", src: "/images/skyluxe.png" },
  { name: "Haier", src: "/images/haier.png.png" },
  { name: "Toshiba", src: "/images/toshiba.png.png" },
];

export function BrandMarquee() {
  const repeatedBrands = [...brands, ...brands];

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
      <div className="brand-marquee__viewport">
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
        .brand-marquee__viewport { overflow: hidden; width: 100%; }
        .brand-marquee__track {
          display: flex;
          width: max-content;
          align-items: center;
          animation: brand-marquee-scroll 38s linear infinite;
        }
        .brand-marquee__viewport:hover .brand-marquee__track { animation-play-state: paused; }
        .brand-marquee__item {
          position: relative;
          display: flex;
          width: 190px;
          height: 54px;
          flex: 0 0 190px;
          align-items: center;
          justify-content: center;
          padding: 0 30px;
        }
        .brand-marquee__logo {
          display: block;
          width: 100%;
          height: 42px;
          object-fit: contain;
          filter: grayscale(1);
          opacity: .78;
          transition: filter .2s ease, opacity .2s ease;
        }
        .brand-marquee__item:hover .brand-marquee__logo { filter: grayscale(0); opacity: 1; }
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
          .brand-marquee__item { width: 150px; flex-basis: 150px; padding: 0 22px; }
          .brand-marquee__logo { height: 36px; }
        }
      `}</style>
    </section>
  );
}
