"use client";

import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import LogoFabia from "./LogoFabia";
import { useSeccionActiva } from "@/hooks/useSeccionActiva";
import { enlaceWhatsAppPor } from "@/lib/contacto";

const enlacesNav = [
  { nombre: "Niveles", href: "#niveles", seccion: "niveles" },
  { nombre: "Cómo funciona", href: "#como-funciona", seccion: "como-funciona" },
  { nombre: "Programa", href: "#programa", seccion: "programa" },
  { nombre: "Precios", href: "#precios", seccion: "precios" },
  { nombre: "FAQ", href: "#faq", seccion: "faq" },
];

export default function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const seccionActiva = useSeccionActiva();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 md:py-4">
        {/* Logo */}
        <a href="#" className="flex-shrink-0" aria-label="fabIA — Inicio">
          <LogoFabia tamano="sm" className="md:hidden" />
          <LogoFabia tamano="md" className="hidden md:inline-flex" />
        </a>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-7 lg:flex">
          {enlacesNav.map((enlace) => (
            <a
              key={enlace.href}
              href={enlace.href}
              className={`relative text-sm font-medium transition-colors ${
                seccionActiva === enlace.seccion
                  ? "text-[#0B0B0B]"
                  : "text-[#4B5563] hover:text-[#0B0B0B]"
              }`}
            >
              {enlace.nombre}
              <span
                className={`absolute -bottom-[13px] left-0 right-0 h-[2px] origin-center transition-all duration-200 ${
                  seccionActiva === enlace.seccion
                    ? "scale-x-100 opacity-100"
                    : "scale-x-0 opacity-0"
                }`}
                style={{ background: "var(--gradiente-fabia)" }}
              />
            </a>
          ))}
        </nav>

        {/* CTA desktop */}
        <a
          href={enlaceWhatsAppPor("diagnostico")}
          target="_blank"
          rel="noopener noreferrer"
          className="boton-primario hidden items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white lg:inline-flex"
        >
          <MessageCircle size={16} />
          Consulta inicial
        </a>

        {/* Botón menú mobile */}
        <button
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#4B5563] transition-colors hover:bg-[#F5F5F5] lg:hidden"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menú mobile */}
      <div
        className={`menu-mobile-enter border-t border-[#E5E7EB] bg-white lg:hidden ${
          menuAbierto ? "abierto" : ""
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {enlacesNav.map((enlace) => (
            <a
              key={enlace.href}
              href={enlace.href}
              onClick={() => setMenuAbierto(false)}
              className="rounded-lg py-3 text-base font-medium text-[#4B5563] transition-colors hover:bg-[#F5F5F5] hover:text-[#0B0B0B]"
            >
              {enlace.nombre}
            </a>
          ))}
          <a
            href={enlaceWhatsAppPor("diagnostico")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuAbierto(false)}
            className="boton-primario mt-3 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle size={16} />
            Agendar consulta inicial
          </a>
        </nav>
      </div>
    </header>
  );
}
