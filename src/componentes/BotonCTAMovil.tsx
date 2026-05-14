"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { enlaceWhatsAppPor } from "@/lib/contacto";

export default function BotonCTAMovil() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let scrolleadoSuficiente = false;
    let footerAVista = false;

    const actualizar = () => {
      setVisible(scrolleadoSuficiente && !footerAVista);
    };

    const onScroll = () => {
      scrolleadoSuficiente = window.scrollY > 500;
      actualizar();
    };

    const footer = document.querySelector("footer");
    const observador = footer
      ? new IntersectionObserver(
          ([entrada]) => {
            footerAVista = entrada.isIntersecting;
            actualizar();
          },
          { rootMargin: "0px 0px -50% 0px" } // se considera "a vista" cuando entra > 50% al viewport desde abajo
        )
      : null;

    if (footer && observador) observador.observe(footer);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      observador?.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E7EB] bg-white/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}
      aria-hidden={!visible}
    >
      <a
        href={enlaceWhatsAppPor("diagnostico")}
        target="_blank"
        rel="noopener noreferrer"
        className="boton-primario flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
        tabIndex={visible ? 0 : -1}
      >
        <MessageCircle size={18} />
        Agendar consulta inicial
        <ArrowRight size={16} />
      </a>
    </div>
  );
}
