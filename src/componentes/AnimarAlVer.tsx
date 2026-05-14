"use client";

import { useEnPantalla } from "@/hooks/useEnPantalla";

interface PropiedadesAnimarAlVer {
  children: React.ReactNode;
  className?: string;
  demora?: number;
}

export default function AnimarAlVer({
  children,
  className = "",
  demora = 0,
}: PropiedadesAnimarAlVer) {
  const { ref, enPantalla } = useEnPantalla({ umbral: 0.1 });

  return (
    <div
      ref={ref}
      className={`animar-entrada ${enPantalla ? "visible" : ""} ${className}`}
      style={demora > 0 ? { transitionDelay: `${demora}ms` } : undefined}
    >
      {children}
    </div>
  );
}
