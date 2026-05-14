import { UserRound, Video, FileText, MessageCircle, BookOpen } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";

const incluye = [
  {
    icono: UserRound,
    titulo: "Sesiones individuales",
    texto:
      "Coaching uno a uno por videollamada (Google Meet o Zoom). Cada sesión se planifica sobre tu caso y se graba para que la revises.",
  },
  {
    icono: FileText,
    titulo: "Plan diseñado al inicio",
    texto:
      "Después de la consulta inicial entrego el detalle de los temas a cubrir, el orden y los objetivos por sesión.",
  },
  {
    icono: BookOpen,
    titulo: "Material entregado",
    texto:
      "Prompts, plantillas, documentación y workflows aplicables a tu caso. Se entregan en un workspace propio (Notion).",
  },
  {
    icono: MessageCircle,
    titulo: "Consultas entre sesiones",
    texto:
      "Acceso por WhatsApp durante la duración del programa para resolver dudas puntuales sobre lo trabajado.",
  },
  {
    icono: Video,
    titulo: "Grabación de cada sesión",
    texto:
      "Quedan disponibles para revisar las veces que necesites. Las notas y el material entregado también.",
  },
];

export default function Solucion() {
  return (
    <section className="bg-white px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <AnimarAlVer className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Qué incluye
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            Modalidad y entregables
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4B5563]">
            El servicio es individual, online y se entrega con material aplicable al caso de cada persona.
          </p>
        </AnimarAlVer>

        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {incluye.map(({ icono: Icono, titulo, texto }, i) => (
            <AnimarAlVer key={titulo} demora={i * 80}>
              <div className="tarjeta-elevable h-full rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#5B21B6]">
                  <Icono size={22} strokeWidth={2} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#0B0B0B]">
                  {titulo}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B5563]">{texto}</p>
              </div>
            </AnimarAlVer>
          ))}
        </div>
      </div>
    </section>
  );
}
