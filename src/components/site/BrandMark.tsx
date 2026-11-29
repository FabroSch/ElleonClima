import { useState, type CSSProperties } from "react";

import { brand } from "@/content/site";

/*
 * Logo de cabecera: símbolo del león (animado) + logotipo de texto (estático).
 *
 * El símbolo y el texto son recortes exactos del logo original (src/content/site.ts).
 * No se redibujan ni se deforman.
 *
 * ANIMACIÓN DE LA BOCA — ESPACIO RESERVADO (pendiente de SVG por capas):
 * abrir la boca exige un SVG del símbolo con la mandíbula en un grupo propio (por ejemplo
 * <g id="mandibula">). Con una imagen plana no se deforma nada: solo se emite el soplo de
 * aire desde el punto brand.airflow. Cuando exista el SVG por capas, se incrusta aquí y la
 * mandíbula rota unos grados durante la misma animación de 1,2 s.
 */

const snowflakes = [
  { x: 34, y: -7, delay: 0, duration: 1.15, size: 12, drift: 38 },
  { x: 25, y: 4, delay: 0.08, duration: 1.35, size: 9, drift: 48 },
  { x: 43, y: -2, delay: 0.16, duration: 1.05, size: 14, drift: 32 },
  { x: 18, y: 8, delay: 0.22, duration: 1.4, size: 8, drift: 42 },
  { x: 31, y: 12, delay: 0.3, duration: 1.2, size: 11, drift: 54 },
  { x: 48, y: 7, delay: 0.38, duration: 1.3, size: 10, drift: 44 },
  { x: 13, y: -5, delay: 0.44, duration: 1.1, size: 7, drift: 36 },
];

export function BrandMark() {
  // Changing the key remounts the particles, which replays the one-shot animation on hover.
  const [run, setRun] = useState(0);

  return (
    <a
      href="#inicio"
      className="group flex min-w-0 items-center gap-0"
      aria-label={`${brand.name}, inicio`}
      onMouseEnter={() => setRun((value) => value + 1)}
    >
      <span className="relative h-[4.5rem] w-[3.75rem] shrink-0 sm:h-20 sm:w-[4.1rem]">
        {brand.symbolSrc ? (
          <img
            src={brand.symbolSrc}
            alt=""
            width={774}
            height={861}
            className="h-full w-full object-contain"
          />
        ) : (
          <span
            data-logo-placeholder
            title="Espacio reservado para el símbolo original del león"
            className="flex size-12 items-center justify-center rounded-md border border-dashed border-brand/60 text-[8px] font-semibold tracking-wider text-brand"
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
          {snowflakes.map((flake, index) => (
            <i key={index} className="airflow-snowflake" aria-hidden="true" style={{
              "--snow-y": flake.y + "px",
              "--snow-x": flake.x + "px",
              "--snow-drift": flake.drift + "px",
              "--snow-delay": flake.delay + "s",
              "--snow-duration": flake.duration + "s",
              "--snow-size": flake.size + "px",
            } as CSSProperties}>❄</i>
          ))}
        </span>
      </span>
      {brand.wordmarkSrc ? (
        <img
          src={brand.wordmarkSrc}
          alt={brand.name}
          width={909}
          height={221}
          className="-ml-1.5 h-10 w-auto sm:h-12"
        />
      ) : (
        <span className="truncate text-[15px] font-semibold tracking-[0.08em] text-foreground">
          {brand.name}
        </span>
      )}
    </a>
  );
}
