"use client";

import { useEffect, useState } from "react";

const IDS_SECCIONES = ["niveles", "como-funciona", "programa", "precios", "faq"];

export function useSeccionActiva() {
  const [seccionActiva, setSeccionActiva] = useState<string>("");

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visible = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setSeccionActiva(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.5], rootMargin: "-80px 0px -40% 0px" }
    );

    IDS_SECCIONES.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });

    return () => observador.disconnect();
  }, []);

  return seccionActiva;
}
