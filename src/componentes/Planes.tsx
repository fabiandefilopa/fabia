import { Check, MessageCircle, ArrowRight } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";
import NombreFabia from "./NombreFabia";
import { enlaceWhatsAppPor, type ClaveMensaje } from "@/lib/contacto";

type Plan = {
  nombre: string;
  para: string;
  precio: string;
  precioDetalle: string;
  cuotas?: string;
  bullets: string[];
  ctaTexto: string;
  ctaClave: ClaveMensaje;
  destacado?: boolean;
};

const planes: Plan[] = [
  {
    nombre: "Esencial",
    para: "Programa para principiantes",
    precio: "$150.000",
    precioDetalle: "ARS · precio total",
    cuotas: "Hasta 3 cuotas sin interés con Mercado Pago",
    bullets: [
      "4 sesiones individuales de 60 a 75 minutos",
      "Plan de trabajo escrito al inicio del programa",
      "Consultas por WhatsApp durante el programa",
      "Grabación y notas de cada sesión",
      "Material entregado al cierre",
    ],
    ctaTexto: "Solicitar información",
    ctaClave: "esencial",
  },
  {
    nombre: "Pro",
    para: "Programa para usuarios avanzados",
    precio: "$400.000",
    precioDetalle: "ARS · precio total",
    cuotas: "Hasta 6 cuotas sin interés con Mercado Pago",
    bullets: [
      "8 sesiones individuales de 90 minutos",
      "Proyecto final aplicado al caso del alumno",
      "Repositorio de workflows n8n y prompts",
      "Revisiones asincrónicas por WhatsApp",
      "Acceso a actualizaciones mensuales",
    ],
    ctaTexto: "Solicitar información",
    ctaClave: "pro",
    destacado: true,
  },
];

export default function Planes() {
  return (
    <section id="precios" className="bg-[#FAFAFA] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <AnimarAlVer className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Precios
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            Programas y costos
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4B5563]">
            Todos los programas incluyen consulta inicial sin cargo. La forma de pago se acuerda al confirmar la inscripción.
          </p>
        </AnimarAlVer>

        <div className="mx-auto grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          {planes.map((plan, i) => (
            <AnimarAlVer key={plan.nombre} demora={i * 100} className="h-full">
              <CardPlan plan={plan} />
            </AnimarAlVer>
          ))}
        </div>

        <AnimarAlVer className="mt-10 text-center">
          <p className="mb-1 text-sm font-semibold text-[#0B0B0B]">
            Formas de pago aceptadas
          </p>
          <p className="text-sm text-[#4B5563]">
            Mercado Pago · Transferencia bancaria · USDT · Wise / PayPal para clientes del exterior
          </p>
        </AnimarAlVer>
      </div>
    </section>
  );
}

function CardPlan({ plan }: { plan: Plan }) {
  if (plan.destacado) {
    return (
      <div className="relative h-full">
        {/* Glow muy sutil detrás del card destacado */}
        <div
          aria-hidden
          className="absolute -inset-1 -z-10 rounded-[28px] opacity-30 blur-xl"
          style={{ background: "var(--gradiente-fabia)" }}
        />
        {/* Wrapper con borde gradiente — usa padding y mask para crear borde de 2px */}
        <div
          className="relative h-full rounded-3xl p-[2px] shadow-xl"
          style={{ background: "var(--gradiente-fabia-135)" }}
        >
          <div className="flex h-full flex-col rounded-[calc(1.5rem-2px)] bg-white p-7 md:p-8">
            <CardContenido plan={plan} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-3xl border border-[#E5E7EB] bg-white p-7 md:p-8">
      <CardContenido plan={plan} />
    </div>
  );
}

function CardContenido({ plan }: { plan: Plan }) {
  return (
    <>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="mb-1 text-xl font-extrabold text-[#0B0B0B] md:text-2xl">
            <NombreFabia /> {plan.nombre}
          </h3>
          <p className="text-sm text-[#4B5563]">{plan.para}</p>
        </div>
        {plan.destacado && (
          <span
            className="flex-shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
            style={{ background: "var(--gradiente-boton)" }}
          >
            Recomendado
          </span>
        )}
      </div>

      <div className="mb-6 border-t border-[#E5E7EB] pt-5">
        <div className="text-4xl font-extrabold text-[#0B0B0B] md:text-5xl">
          {plan.precio}
        </div>
        <p className="mt-1 text-xs font-medium text-[#4B5563]">
          {plan.precioDetalle}
        </p>
        {plan.cuotas && (
          <p className="mt-1 text-xs text-[#9CA3AF]">{plan.cuotas}</p>
        )}
      </div>

      <ul className="mb-8 flex-1 space-y-3">
        {plan.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 text-sm text-[#4B5563]"
          >
            <Check
              size={16}
              className="mt-0.5 flex-shrink-0 text-[#5B21B6]"
              strokeWidth={2.5}
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <a
        href={enlaceWhatsAppPor(plan.ctaClave)}
        target="_blank"
        rel="noopener noreferrer"
        className={
          plan.destacado
            ? "boton-primario inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
            : "inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0B0B0B] bg-[#0B0B0B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1A1A1A]"
        }
      >
        <MessageCircle size={16} />
        {plan.ctaTexto}
        <ArrowRight size={16} />
      </a>
    </>
  );
}
