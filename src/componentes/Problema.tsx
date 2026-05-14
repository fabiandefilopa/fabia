import { Briefcase, Building2, Stethoscope, GraduationCap } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";

const perfiles = [
  {
    icono: Briefcase,
    titulo: "Profesionales independientes",
    texto:
      "Contadores, abogados, arquitectos, diseñadores. Aplicar IA a investigación, redacción, gestión de clientes y propuestas.",
  },
  {
    icono: Building2,
    titulo: "PyMEs y comercios",
    texto:
      "Atención al cliente, descripciones de producto, automatización de respuestas, análisis básico de datos del negocio.",
  },
  {
    icono: Stethoscope,
    titulo: "Quienes nunca usaron IA",
    texto:
      "Personas sin formación técnica que necesitan empezar desde el primer paso: abrir una cuenta y entender cómo funciona.",
  },
  {
    icono: GraduationCap,
    titulo: "Usuarios avanzados",
    texto:
      "Quienes ya usan IA habitualmente y quieren llegar a workflows con n8n, agentes, RAG y conexión a APIs.",
  },
];

export default function Problema() {
  return (
    <section className="bg-[#FAFAFA] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <AnimarAlVer className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Para quién
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            A quién está dirigido el servicio
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4B5563]">
            Trabajo con cuatro perfiles. El programa, el ritmo y los ejemplos se ajustan según el caso.
          </p>
        </AnimarAlVer>

        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {perfiles.map(({ icono: Icono, titulo, texto }, i) => (
            <AnimarAlVer key={titulo} demora={i * 100}>
              <div className="tarjeta-elevable h-full rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#5B21B6]">
                  <Icono size={22} strokeWidth={2} />
                </div>
                <h3 className="mb-2 text-base font-bold leading-snug text-[#0B0B0B]">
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
