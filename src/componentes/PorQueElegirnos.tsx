import {
  GraduationCap,
  ShieldCheck,
  RefreshCw,
  UserRound,
  FileText,
  Layers,
} from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";
import NombreFabia from "./NombreFabia";

const items = [
  {
    icono: GraduationCap,
    titulo: "Formación técnica",
    texto:
      "El servicio lo brinda un profesional con tres años de estudios en Ingeniería en Sistemas y experiencia aplicando IA en proyectos reales. La explicación se mantiene clara, pero el fundamento es técnico.",
  },
  {
    icono: UserRound,
    titulo: "Atención individual",
    texto:
      "Las sesiones son uno a uno, sin grupos. El programa se diseña sobre tu caso, no sobre un currículo genérico predefinido.",
  },
  {
    icono: Layers,
    titulo: "Niveles diferenciados",
    texto:
      "Esencial y Pro son programas distintos, no el mismo curso con velocidad ajustada. El contenido, la duración y los entregables son específicos a cada nivel.",
  },
  {
    icono: RefreshCw,
    titulo: "Material actualizado",
    texto:
      "Las herramientas de IA cambian con frecuencia. Los prompts, workflows y plantillas se revisan periódicamente para reflejar las versiones actuales de los modelos y plataformas.",
  },
  {
    icono: FileText,
    titulo: "Entregables documentados",
    texto:
      "Al finalizar, el alumno se queda con notas estructuradas, grabaciones, prompts probados y workflows propios. No es un servicio que termina cuando se cierra la última videollamada.",
  },
  {
    icono: ShieldCheck,
    titulo: "Garantía de devolución",
    texto:
      "Si después de las primeras dos sesiones del programa contratado considerás que no cumple con lo acordado, se reintegra el monto correspondiente sin cargos administrativos.",
  },
];

export default function PorQueElegirnos() {
  return (
    <section className="bg-white px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <AnimarAlVer className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Sobre el servicio
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            Cómo trabaja <NombreFabia />
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4B5563]">
            Seis aspectos que definen la modalidad del servicio.
          </p>
        </AnimarAlVer>

        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map(({ icono: Icono, titulo, texto }, i) => (
            <AnimarAlVer key={titulo} demora={i * 80}>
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
