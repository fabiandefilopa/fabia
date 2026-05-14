"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";

const preguntas = [
  {
    q: "¿Necesito conocimientos previos para empezar?",
    a: "No para el programa Esencial. La primera sesión incluye la creación de la cuenta en la plataforma correspondiente y la familiarización con la interfaz. Para el programa Pro se asume uso habitual de herramientas como ChatGPT, Claude o Gemini.",
  },
  {
    q: "¿Las sesiones son en vivo o pregrabadas?",
    a: "En vivo, individuales, por Google Meet o Zoom. Cada sesión se graba y queda disponible para revisar las veces que sea necesario, junto con las notas y el material entregado.",
  },
  {
    q: "¿Cuánto duran los programas?",
    a: "El programa Esencial son 4 sesiones distribuidas en 4 semanas. El programa Pro son 8 sesiones distribuidas en 8 a 10 semanas. Las fechas se acuerdan según la disponibilidad horaria del alumno.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Mercado Pago (hasta 3 o 6 cuotas sin interés según el programa), transferencia bancaria, USDT o, para clientes del exterior, Wise/PayPal en USD. Se confirma la fecha de inicio una vez recibido el primer pago.",
  },
  {
    q: "¿Se emite factura?",
    a: "Sí. Factura C para consumidor final dentro de Argentina y Factura E para exportación de servicios al exterior.",
  },
  {
    q: "¿Hay un tope de edad o requisitos técnicos particulares?",
    a: "No. El programa Esencial está diseñado específicamente para personas sin experiencia previa, sin tope de edad. Los requisitos son una computadora o tablet, conexión a internet estable y disponibilidad para las sesiones acordadas.",
  },
  {
    q: "¿Qué pasa si el servicio no cumple lo acordado?",
    a: "La primera consulta es sin cargo. Si después de las dos primeras sesiones del programa contratado el alumno considera que no se está cumpliendo con el plan presentado, se reintegra el monto correspondiente.",
  },
  {
    q: "¿En qué se diferencia esto de un curso grabado de plataforma online?",
    a: "El servicio es individual y en vivo, con material adaptado al caso del alumno, no genérico. La diferencia operativa principal es el acceso al instructor entre sesiones y la posibilidad de aplicar el contenido a problemas reales mientras se aprende.",
  },
  {
    q: "¿Atienden clientes fuera de Argentina?",
    a: "Sí. Las sesiones son online, lo que permite trabajar con clientes de cualquier país. Los precios para el exterior se manejan en USD a través de Wise, Stripe o USDT. Se emite Factura E.",
  },
];

export default function PreguntasFrecuentes() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <AnimarAlVer className="mb-10 text-center md:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Consultas frecuentes
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            Preguntas frecuentes
          </h2>
        </AnimarAlVer>

        <div className="space-y-3">
          {preguntas.map((p, i) => {
            const estaAbierta = abierta === i;
            return (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  estaAbierta ? "border-[#5B21B6]" : "border-[#E5E7EB]"
                }`}
              >
                <button
                  onClick={() => setAbierta(estaAbierta ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAFAFA] md:px-6 md:py-5"
                  aria-expanded={estaAbierta}
                >
                  <span className="text-base font-semibold text-[#0B0B0B] md:text-lg">
                    {p.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-[#4B5563] transition-transform duration-300 ${
                      estaAbierta ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    estaAbierta
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#4B5563] md:px-6 md:pb-6 md:text-base">
                      {p.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
