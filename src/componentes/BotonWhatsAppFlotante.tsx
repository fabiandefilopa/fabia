"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { enlaceWhatsAppPor } from "@/lib/contacto";

export default function BotonWhatsAppFlotante() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={enlaceWhatsAppPor("diagnostico")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar por WhatsApp"
      className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl transition-all duration-300 hover:scale-110 lg:flex ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      style={{ background: "var(--gradiente-fabia-135)" }}
    >
      <span
        aria-hidden
        className="absolute inset-0 animate-ping rounded-full opacity-25"
        style={{ background: "var(--gradiente-fabia-135)" }}
      />
      <MessageCircle size={24} className="relative" />
    </a>
  );
}
