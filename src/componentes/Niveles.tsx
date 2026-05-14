import { Sprout, Rocket, ArrowRight } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";
import NombreFabia from "./NombreFabia";

type Nivel = {
  badge: string;
  icono: typeof Sprout;
  nombre: string;
  descripcion: string;
  destacados: string[];
  destacado?: boolean;
};

const nivelEsencial: Nivel = {
  badge: "Sin experiencia previa",
  icono: Sprout,
  nombre: "Esencial",
  descripcion:
    "Para personas que no han usado herramientas de IA o que las utilizaron sin obtener resultados. El programa empieza desde la creación de la cuenta y avanza hasta el uso aplicado en tareas cotidianas y de trabajo.",
  destacados: [
    "Desde la creación de la cuenta",
    "Sin requisitos técnicos previos",
    "8 módulos · 4 sesiones",
  ],
};

const nivelPro: Nivel = {
  badge: "Usuarios habituales de IA",
  icono: Rocket,
  nombre: "Pro",
  descripcion:
    "Para quienes ya usan ChatGPT, Claude o Gemini de forma habitual y quieren incorporar prompt engineering avanzado, RAG, agentes (Claude Agent SDK, OpenAI Agents) y automatización con n8n aplicada al trabajo o negocio propio.",
  destacados: [
    "Prompt engineering, RAG, MCP",
    "Automatización con n8n y agentes",
    "10 módulos · 8 sesiones",
  ],
  destacado: true,
};

export default function Niveles() {
  return (
    <section id="niveles" className="bg-[#FAFAFA] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <AnimarAlVer className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Programas
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            Dos niveles según tu punto de partida
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4B5563]">
            El contenido y el ritmo difieren significativamente entre programas. Si tenés dudas sobre cuál te corresponde, lo resolvemos en la consulta inicial.
          </p>
        </AnimarAlVer>

        <div className="mx-auto grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          {[nivelEsencial, nivelPro].map((nivel, i) => (
            <AnimarAlVer key={nivel.nombre} demora={i * 120} className="h-full">
              <CardNivel nivel={nivel} />
            </AnimarAlVer>
          ))}
        </div>
      </div>
    </section>
  );
}

function CardNivel({ nivel }: { nivel: Nivel }) {
  if (nivel.destacado) {
    return (
      <div className="relative h-full">
        <div
          aria-hidden
          className="absolute -inset-1 -z-10 rounded-[28px] opacity-25 blur-xl"
          style={{ background: "var(--gradiente-fabia)" }}
        />
        <div
          className="relative h-full rounded-3xl p-[2px] shadow-xl"
          style={{ background: "var(--gradiente-fabia-135)" }}
        >
          <div className="flex h-full flex-col rounded-[calc(1.5rem-2px)] bg-white p-6 md:p-8">
            <CardContenido nivel={nivel} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-3xl border border-[#E5E7EB] bg-white p-6 md:p-8">
      <CardContenido nivel={nivel} />
    </div>
  );
}

function CardContenido({ nivel }: { nivel: Nivel }) {
  const Icono = nivel.icono;

  return (
    <>
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#4B5563]">
          {nivel.badge}
        </span>
        {nivel.destacado && (
          <span
            className="flex-shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
            style={{ background: "var(--gradiente-boton)" }}
          >
            Recomendado
          </span>
        )}
      </div>

      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#5B21B6]">
          <Icono size={24} strokeWidth={2} />
        </div>
        <h3 className="text-2xl font-extrabold text-[#0B0B0B] md:text-3xl">
          <NombreFabia /> {nivel.nombre}
        </h3>
      </div>

      <p className="mb-6 text-base leading-relaxed text-[#4B5563]">
        {nivel.descripcion}
      </p>

      <ul className="mb-8 flex-1 space-y-2.5 border-t border-[#E5E7EB] pt-5">
        {nivel.destacados.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm font-medium text-[#0B0B0B]"
          >
            <span
              aria-hidden
              className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
              style={{ background: "var(--gradiente-boton)" }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <a
        href="#precios"
        className={
          nivel.destacado
            ? "boton-primario inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
            : "boton-secundario inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B0B0B]"
        }
      >
        Ver detalle y precio
        <ArrowRight size={16} />
      </a>
    </>
  );
}
