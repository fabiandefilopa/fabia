import { Instagram, Mail, MessageCircle } from "lucide-react";
import LogoFabia from "./LogoFabia";
import NombreFabia from "./NombreFabia";
import {
  enlaceWhatsAppPor,
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  EMAIL,
} from "@/lib/contacto";

const navFooter = [
  { href: "#niveles", label: "Niveles" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#programa", label: "Programa" },
  { href: "#precios", label: "Precios" },
  { href: "#faq", label: "FAQ" },
];

export default function PieDePagina() {
  const anio = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] px-4 pb-10 pt-16 text-white md:px-6 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr] md:gap-12">
          {/* Marca */}
          <div>
            <LogoFabia tamano="md" variante="oscuro" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Coaching individual en Inteligencia Artificial. Dos programas según el punto de partida: Esencial y Pro.
            </p>
            <a
              href={enlaceWhatsAppPor("generico")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5"
            >
              <MessageCircle size={16} />
              Escribime por WhatsApp
            </a>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/40">
              Navegación
            </h3>
            <ul className="space-y-2.5">
              {navFooter.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/40">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Mail size={14} />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Instagram size={14} />
                  @{INSTAGRAM_USUARIO}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="mt-12 border-t border-white/10 pt-6 md:mt-16">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-white/40 md:flex-row">
            <p>© {anio} <NombreFabia variante="oscuro" />. Coaching individual en Inteligencia Artificial · Argentina.</p>
            <p>Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
