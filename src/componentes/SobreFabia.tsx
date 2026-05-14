import { Code2, Bot, Workflow, GraduationCap } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";

const credenciales = [
  { icono: GraduationCap, label: "3 años · Ingeniería en Sistemas" },
  { icono: Bot, label: "Implementaciones con LLMs en producción" },
  { icono: Workflow, label: "n8n · APIs · RAG · MCP" },
  { icono: Code2, label: "Desarrollo de agentes a medida" },
];

export default function SobreFabia() {
  return (
    <section className="bg-[#FAFAFA] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-5xl">
        <AnimarAlVer>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <div className="relative mx-auto w-full max-w-xs lg:mx-0">
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 rounded-3xl opacity-25 blur-2xl"
                style={{ background: "var(--gradiente-fabia)" }}
              />
              <div className="aspect-square overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-md">
                <div
                  className="flex h-full w-full items-center justify-center text-7xl font-extrabold tracking-tight"
                  style={{
                    background:
                      "linear-gradient(135deg, #FAFAFA 0%, #F3E8FF 100%)",
                  }}
                >
                  <span className="texto-degradado">F</span>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-[#9CA3AF]">
                Reemplazar por foto profesional
              </p>
            </div>

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
                Quién brinda el servicio
              </div>

              <h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-[#0B0B0B] sm:text-4xl">
                Formación técnica + práctica aplicada
              </h2>

              <div className="mb-6 space-y-4 text-base leading-relaxed text-[#4B5563]">
                <p>
                  El servicio lo brinda un profesional con{" "}
                  <strong className="text-[#0B0B0B]">
                    tres años de estudios en Ingeniería en Sistemas
                  </strong>{" "}
                  y experiencia práctica desarrollando integraciones con LLMs, automatizaciones con n8n y agentes para casos reales.
                </p>
                <p>
                  El enfoque combina la base técnica (entender cómo funcionan los modelos, sus límites y costos) con la aplicación concreta al caso de cada alumno. No se asume conocimiento previo en el programa Esencial; se asume manejo habitual de IA en el programa Pro.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {credenciales.map(({ icono: Icono, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3"
                  >
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#5B21B6]">
                      <Icono size={18} strokeWidth={2} />
                    </div>
                    <span className="text-sm font-medium text-[#0B0B0B]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimarAlVer>
      </div>
    </section>
  );
}
