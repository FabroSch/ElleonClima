import { useState, type CSSProperties } from "react";

import { brand } from "@/content/site";

/*
 * Logo de cabecera: símbolo del león (animado) + logotipo de texto (estático).
 *
 * ESTADO: ESPACIO RESERVADO. Los archivos originales del logo aún no están en el proyecto,
 * así que no se dibuja ningún león. Al añadirlos en src/content/site.ts (brand.symbolSrc),
 * se muestran tal cual, sin modificar.
 *
 * ANIMACIÓN DE LA BOCA (pendiente de SVG por capas):
 * abrir la boca exige un SVG del símbolo con la mandíbula en un grupo propio (por ejemplo
 * <g id="mandibula">). Con una imagen plana no se deforma nada: solo se emite el soplo de
 * aire desde el punto brand.airflow. Cuando exista el SVG por capas, se incrusta aquí y la
 * mandíbula rota unos grados durante la misma animación de 1,2 s.
 */

const particles = [
  { c: "var(--cyan)", w: 5, h: 5, y: -2, x: 34, d: 0 },
  { c: "var(--brand)", w: 4, h: 4, y: 4, x: 42, d: 0.06 },
  { c: "var(--cyan)", w: 12, h: 2, y: -6, x: 38, d: 0.1 },
  { c: "var(--gold)", w: 3, h: 3, y: 1, x: 30, d: 0.16 },
  { c: "var(--brand)", w: 10, h: 2, y: 6, x: 46, d: 0.2 },
  { c: "var(--cyan)", w: 3, h: 3, y: -4, x: 50, d: 0.26 },
  { c: "var(--cyan)", w: 4, h: 4, y: 3, x: 36, d: 0.3 },
];

export function BrandMark() {
  // Changing the key remounts the particles, which replays the one-shot animation on hover.
  const [run, setRun] = useState(0);

  return (
    <a
      href="#inicio"
      className="group flex min-w-0 items-center gap-2.5"
      aria-label={`${brand.name}, inicio`}
      onMouseEnter={() => setRun((value) => value + 1)}
    >
      <span className="relative size-9 shrink-0">
        {brand.symbolSrc ? (
          <img
            src={brand.symbolSrc}
            alt=""
            width={36}
            height={36}
            className="size-9 object-contain"
          />
        ) : (
          <span
            data-logo-placeholder
            title="Espacio reservado para el símbolo original del león"
            className="flex size-9 items-center justify-center rounded-md border border-dashed border-brand/60 text-[8px] font-semibold tracking-wider text-brand"
          >
            LOGO
          </span>
        )}
        <span
          key={run}
          aria-hidden="true"
          className="airflow"
          style={
            {
              "--mouth-x": brand.airflow.mouthX,
              "--mouth-y": brand.airflow.mouthY,
              "--air-angle": brand.airflow.angle,
            } as CSSProperties
          }
        >
          {particles.map((p, index) => (
            <i
              key={index}
              style={
                {
                  "--c": p.c,
                  "--w": `${p.w}px`,
                  "--h": `${p.h}px`,
                  "--y": `${p.y}px`,
                  "--x": `${p.x}px`,
                  "--d": `${p.d}s`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      </span>
      {brand.wordmarkSrc ? (
        <img src={brand.wordmarkSrc} alt={brand.name} height={20} className="h-5 w-auto" />
      ) : (
        <span className="truncate text-[15px] font-semibold tracking-[0.08em] text-foreground">
          {brand.name}
        </span>
      )}
    </a>
  );
}
