"use client";

import { useEffect, useRef, useState } from "react";

interface OpcionesEnPantalla {
  umbral?: number;
  margen?: string;
  soloUnaVez?: boolean;
}

export function useEnPantalla<T extends HTMLElement = HTMLDivElement>(
  opciones: OpcionesEnPantalla = {}
) {
  const { umbral = 0.15, margen = "0px", soloUnaVez = true } = opciones;
  const ref = useRef<T>(null);
  const [enPantalla, setEnPantalla] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setEnPantalla(true);
          if (soloUnaVez) observador.unobserve(elemento);
        } else if (!soloUnaVez) {
          setEnPantalla(false);
        }
      },
      { threshold: umbral, rootMargin: margen }
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, [umbral, margen, soloUnaVez]);

  return { ref, enPantalla };
}
