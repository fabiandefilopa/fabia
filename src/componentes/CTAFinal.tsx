import { MessageCircle } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";
import { enlaceWhatsAppPor } from "@/lib/contacto";

export default function CTAFinal() {
  return (
    <section className="fondo-cta-decoracion relative overflow-hidden bg-[#0B0B0B] px-4 py-20 md:px-6 md:py-32">
      <div
        aria-hidden
        className="absolute -top-20 right-0 h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{ background: "var(--gradiente-fabia)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-20 left-0 h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{ background: "var(--gradiente-fabia-135)" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <AnimarAlVer>
          <h2 className="mb-6 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
            Consulta inicial sin cargo.
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/70 md:text-xl">
            20 minutos por videollamada o WhatsApp. Conversamos sobre tu objetivo, evalúo si el servicio se adapta a lo que necesitás y, si avanza, te envío el plan por escrito antes de cobrar.
          </p>

          <a
            href={enlaceWhatsAppPor("diagnostico")}
            target="_blank"
            rel="noopener noreferrer"
            className="boton-primario inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white sm:w-auto md:text-lg"
          >
            <MessageCircle size={20} />
            Agendar consulta
          </a>

          <p className="mt-5 text-xs text-white/50">
            Respuesta en horario laboral argentino (9:00 a 20:00, GMT-3).
          </p>
        </AnimarAlVer>
      </div>
    </section>
  );
}
