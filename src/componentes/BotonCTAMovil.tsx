"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { enlaceWhatsAppPor } from "@/lib/contacto";

export default function BotonCTAMovil() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E7EB] bg-white/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}
    >
      <a
        href={enlaceWhatsAppPor("diagnostico")}
        target="_blank"
        rel="noopener noreferrer"
        className="boton-primario flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
      >
        <MessageCircle size={18} />
        Agendar consulta inicial
        <ArrowRight size={16} />
      </a>
    </div>
  );
}
