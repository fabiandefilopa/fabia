import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { enlaceWhatsAppPor } from "@/lib/contacto";

export default function Hero() {
  return (
    <section className="fondo-hero-decoracion relative overflow-hidden bg-white px-4 pt-16 pb-20 md:px-6 md:pt-24 md:pb-28">
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:gap-16">
        {/* Texto */}
        <div className="flex-1 text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-1.5 text-sm font-medium text-[#4B5563]">
            <Sparkles size={14} className="text-[#5B21B6]" />
            Coaching individual · Argentina
          </div>

          <h1 className="mb-6 text-[2rem] font-extrabold leading-[1.08] tracking-tight text-[#0B0B0B] sm:text-5xl md:text-6xl lg:text-[60px]">
            Coaching individual en{" "}
            <span className="texto-degradado">Inteligencia Artificial</span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#4B5563] md:text-xl lg:mx-0">
            Te formo para que uses herramientas de IA en tu trabajo y en tu día a día. Dos programas según tu punto de partida: <strong className="text-[#0B0B0B]">Esencial</strong> si no tenés experiencia previa, y <strong className="text-[#0B0B0B]">Pro</strong> si ya las usás y querés llegar a automatizaciones y agentes.
          </p>

          <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center lg:justify-start">
            <a
              href={enlaceWhatsAppPor("diagnostico")}
              target="_blank"
              rel="noopener noreferrer"
              className="boton-primario inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white sm:w-auto"
            >
              <MessageCircle size={18} />
              Consulta inicial sin cargo
            </a>
            <a
              href="#niveles"
              className="boton-secundario inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-7 py-3.5 text-base font-semibold text-[#0B0B0B] sm:w-auto"
            >
              Ver los programas
              <ArrowRight size={18} />
            </a>
          </div>

          <p className="mt-6 text-sm text-[#4B5563] lg:max-w-md">
            20 minutos por videollamada o WhatsApp. Evaluamos tu objetivo y si el servicio se adapta a lo que necesitás.
          </p>
        </div>

        {/* Visual */}
        <div className="w-full max-w-sm flex-shrink-0 sm:max-w-md lg:max-w-lg">
          <MockupChat />
        </div>
      </div>
    </section>
  );
}

function MockupChat() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[40px] opacity-25 blur-3xl"
        style={{ background: "var(--gradiente-fabia)" }}
      />

      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-full"
              style={{ background: "var(--gradiente-fabia)" }}
            >
              <Sparkles size={14} className="text-white" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#0B0B0B]">Sesión en vivo</div>
              <div className="text-[10px] text-[#4B5563]">Pantalla compartida</div>
            </div>
          </div>
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
          </div>
        </div>

        <div className="space-y-3 bg-white p-4">
          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-2xl rounded-tr-md bg-[#F5F5F5] px-3.5 py-2 text-sm text-[#0B0B0B]">
              Necesito redactar una propuesta para un cliente. ¿Cómo le pido a ChatGPT que mantenga el tono profesional de mi estudio?
            </div>
          </div>

          <div className="flex gap-2">
            <div
              className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full"
              style={{ background: "var(--gradiente-fabia)" }}
            >
              <Sparkles size={11} className="text-white" />
            </div>
            <div className="max-w-[80%] rounded-2xl rounded-tl-md border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#0B0B0B]">
              Vamos a estructurar el prompt con cuatro variables: rol, tarea, contexto y tono. Te lo armo y lo ajustamos juntos.
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3">
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#5B21B6]">
              Prompt resultante
            </div>
            <div className="font-mono text-[11px] leading-relaxed text-[#4B5563]">
              &quot;Actuá como redactor del estudio jurídico [X]. Redactá una propuesta de servicios para [cliente]. Contexto: [3 puntos]. Tono: profesional, claro, sin tecnicismos legales innecesarios. Extensión: 250 palabras.&quot;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
