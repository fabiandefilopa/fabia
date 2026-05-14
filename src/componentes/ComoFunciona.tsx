import { MessageCircle, FileText, Video, Repeat } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";

const pasos = [
  {
    numero: "01",
    icono: MessageCircle,
    titulo: "Consulta inicial",
    texto:
      "20 minutos por videollamada o WhatsApp, sin cargo. Conversamos sobre tu punto de partida, objetivos y disponibilidad horaria.",
  },
  {
    numero: "02",
    icono: FileText,
    titulo: "Plan de trabajo",
    texto:
      "Te envío por escrito el detalle del programa propuesto: temas por sesión, fechas, material y costo. Decidís sin presión.",
  },
  {
    numero: "03",
    icono: Video,
    titulo: "Sesiones individuales",
    texto:
      "Por Google Meet o Zoom con pantalla compartida. Cada sesión se graba y queda disponible junto con notas y material entregado.",
  },
  {
    numero: "04",
    icono: Repeat,
    titulo: "Cierre y continuidad",
    texto:
      "Al finalizar el programa se hace una sesión de cierre con plan de continuidad. Opcionalmente, mentoría mensual recurrente.",
  },
];

export default function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="bg-white px-4 py-20 md:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <AnimarAlVer className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Proceso
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            Cómo se organiza el trabajo
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4B5563]">
            Cuatro etapas, desde la primera consulta hasta el cierre del programa.
          </p>
        </AnimarAlVer>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-12 hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #E5E7EB 10%, #E5E7EB 90%, transparent 100%)",
            }}
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map(({ numero, icono: Icono, titulo, texto }, i) => (
              <AnimarAlVer key={numero} demora={i * 100}>
                <div className="relative h-full rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <div
                    className="mb-4 text-5xl font-extrabold leading-none texto-degradado"
                    aria-hidden
                  >
                    {numero}
                  </div>

                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#5B21B6]">
                    <Icono size={20} strokeWidth={2} />
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-[#0B0B0B]">
                    {titulo}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {texto}
                  </p>
                </div>
              </AnimarAlVer>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
