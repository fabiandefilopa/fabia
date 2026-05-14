"use client";

import { useState } from "react";
import { ChevronDown, Sprout, Rocket } from "lucide-react";
import AnimarAlVer from "./AnimarAlVer";

const programaEsencial = [
  {
    titulo: "Módulo 1 — Fundamentos de Inteligencia Artificial generativa",
    contenido:
      "Qué es un modelo de lenguaje, cómo funciona en términos generales y cuáles son sus límites. Diferencias entre las principales plataformas (ChatGPT, Claude, Gemini, Copilot) y consideraciones de privacidad sobre los datos ingresados.",
  },
  {
    titulo: "Módulo 2 — Acceso y configuración inicial",
    contenido:
      "Creación de la cuenta paso a paso. Recorrido por la interfaz. Diferencias entre planes Free, Go y Plus. Acceso desde computadora, aplicación móvil y WhatsApp. Configuración de privacidad y memoria.",
  },
  {
    titulo: "Módulo 3 — Estructura de un prompt efectivo",
    contenido:
      "Componentes de un prompt: rol, tarea, contexto y formato esperado. Iteración como herramienta de trabajo. Casos prácticos comparando resultados de prompts genéricos versus prompts estructurados.",
  },
  {
    titulo: "Módulo 4 — Aplicación a tareas cotidianas",
    contenido:
      "Redacción de correos y mensajes, resúmenes de documentos largos, traducciones, planificación, comprensión de textos técnicos (contratos, informes médicos, instructivos). Verificación de la información generada.",
  },
  {
    titulo: "Módulo 5 — Aplicación al trabajo o negocio",
    contenido:
      "Casos adaptados al perfil del alumno: redacción comercial, atención al cliente, descripciones de productos, propuestas, informes y presentaciones. Cómo construir plantillas de prompts reutilizables.",
  },
  {
    titulo: "Módulo 6 — Entrada y salida más allá del texto",
    contenido:
      "Modo voz para dictado y conversación. Análisis de imágenes y documentos cargados. Generación de imágenes con DALL-E. Análisis de planillas y archivos PDF subidos a la conversación.",
  },
  {
    titulo: "Módulo 7 — Otras plataformas y control de la computadora con Claude Desktop",
    contenido:
      "Gemini integrado en Google Workspace (Gmail, Docs, Sheets) y Copilot en Microsoft 365. Claude Desktop con acceso al sistema de archivos: cómo conectarlo a tus carpetas y darle instrucciones en lenguaje natural para operar sobre la PC. Ejemplos prácticos: buscar un archivo por nombre o por su contenido (\"encontrá el PDF donde aparece la palabra factura\"), ordenar la carpeta de Descargas en subcarpetas por tipo, renombrar lotes de fotos según fecha, mover archivos entre carpetas, eliminar duplicados, resumir el contenido de varios documentos locales sin tener que abrirlos uno por uno, extraer datos de planillas y consolidarlos. Criterios para elegir la herramienta según la tarea y buenas prácticas para evitar borrar archivos por error.",
  },
  {
    titulo: "Módulo 8 — Seguridad, verificación y uso responsable",
    contenido:
      "Alucinaciones: cómo detectar respuestas incorrectas. Buenas prácticas de privacidad: qué datos no compartir. Verificación cruzada de información sensible. Diseño de un plan de uso sostenible para después del programa.",
  },
];

const programaPro = [
  {
    titulo: "Módulo 1 — Estado del ecosistema y selección de modelos",
    contenido:
      "Modelos de frontera (GPT, Claude, Gemini) y open-source. Diferencias entre modelos de razonamiento, rápidos y multimodales. Criterios de selección por caso de uso, considerando latencia, costo y capacidades.",
  },
  {
    titulo: "Módulo 2 — Prompt engineering avanzado",
    contenido:
      "Técnicas: chain-of-thought, few-shot, role prompting, ReAct y autoconsistencia. Prompts estructurados con XML/Markdown. Prompt chaining. Diseño de system prompts. Evaluación sistemática de variantes.",
  },
  {
    titulo: "Módulo 3 — GPTs personalizados, Claude Projects y Gemini Gems",
    contenido:
      "Construcción de asistentes con conocimiento propio. Configuración de instrucciones, archivos de referencia y acciones (conectores HTTP). Equivalencias entre plataformas y criterios de elección.",
  },
  {
    titulo: "Módulo 4 — RAG: Retrieval-Augmented Generation",
    contenido:
      "Conceptos fundamentales: embeddings, similitud semántica, chunking. Bases vectoriales (Pinecone, Supabase pgvector, Chroma). Implementación práctica de un asistente con datos propios. Límites y costos.",
  },
  {
    titulo: "Módulo 5 — Automatización de procesos con n8n",
    contenido:
      "n8n como capa de orquestación. Integración de modelos de IA con WhatsApp, Gmail, Google Sheets, CRMs y APIs. Workflows típicos: clasificación, enrutamiento, generación de contenido. Hosting (cloud vs self-hosted).",
  },
  {
    titulo: "Módulo 6 — Agentes autónomos",
    contenido:
      "Arquitectura: planificación, herramientas, memoria y bucle de ejecución. OpenAI Agents SDK y Claude Agent SDK. Model Context Protocol (MCP) para integración con herramientas externas. Sistemas multi-agente.",
  },
  {
    titulo: "Módulo 7 — Integración por API y desarrollo asistido",
    contenido:
      "Consumo de APIs de OpenAI, Anthropic y Google desde código (Python, JavaScript) y desde n8n. Herramientas de desarrollo asistido (Cursor, Claude Code, Windsurf). Estimación y control de costos por token.",
  },
  {
    titulo: "Módulo 8 — Flujos de trabajo de productividad",
    contenido:
      "Integración de IA con Notion, calendario y correo. Investigación con Deep Research y verificación cruzada. Generación de contenido a escala con control de calidad. Análisis de datos en lenguaje natural.",
  },
  {
    titulo: "Módulo 9 — Aplicaciones por vertical (a elección del alumno)",
    contenido:
      "Marketing y ventas: prospección automatizada, content operations. Atención al cliente: bots con escalado humano. Servicios profesionales. E-commerce: catálogos, atención y devoluciones. Educación.",
  },
  {
    titulo: "Módulo 10 — Estrategia, compliance y mantenimiento",
    contenido:
      "Diseño de stack a largo plazo. Métricas de ROI por workflow. Manejo de datos sensibles. Marco regulatorio: AI Act europea y normativa argentina vigente. Fuentes confiables para mantenerse actualizado.",
  },
];

type Nivel = "esencial" | "pro";

export default function Programa() {
  const [nivel, setNivel] = useState<Nivel>("esencial");
  const [abierto, setAbierto] = useState<number | null>(0);

  const modulos = nivel === "esencial" ? programaEsencial : programaPro;

  return (
    <section id="programa" className="bg-[#FAFAFA] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-4xl">
        <AnimarAlVer className="mb-10 text-center md:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#5B21B6]">
            Contenido
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[#0B0B0B] sm:text-4xl md:text-5xl">
            Temario por programa
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4B5563]">
            Detalle de los módulos de cada nivel. El orden y los ejemplos se ajustan a tu caso particular.
          </p>
        </AnimarAlVer>

        {/* Tabs de nivel */}
        <AnimarAlVer className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-[#E5E7EB] bg-white p-1.5 shadow-sm">
            <BotonTab
              activo={nivel === "esencial"}
              onClick={() => {
                setNivel("esencial");
                setAbierto(0);
              }}
              icono={Sprout}
              label="Esencial"
            />
            <BotonTab
              activo={nivel === "pro"}
              onClick={() => {
                setNivel("pro");
                setAbierto(0);
              }}
              icono={Rocket}
              label="Pro"
            />
          </div>
        </AnimarAlVer>

        {/* Acordeón de módulos */}
        <div className="space-y-3">
          {modulos.map((modulo, i) => {
            const estaAbierto = abierto === i;
            return (
              <div
                key={`${nivel}-${i}`}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  estaAbierto ? "border-[#A855F7]" : "border-[#E5E7EB]"
                }`}
              >
                <button
                  onClick={() => setAbierto(estaAbierto ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAFAFA] md:px-6 md:py-5"
                  aria-expanded={estaAbierto}
                >
                  <span className="text-base font-semibold text-[#0B0B0B] md:text-lg">
                    {modulo.titulo}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-[#4B5563] transition-transform duration-300 ${
                      estaAbierto ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    estaAbierto
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#4B5563] md:px-6 md:pb-6 md:text-base">
                      {modulo.contenido}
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

function BotonTab({
  activo,
  onClick,
  icono: Icono,
  label,
}: {
  activo: boolean;
  onClick: () => void;
  icono: typeof Sprout;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all md:px-6 md:py-2.5 md:text-base ${
        activo
          ? "text-white shadow-md"
          : "text-[#4B5563] hover:text-[#0B0B0B]"
      }`}
      style={activo ? { background: "var(--gradiente-fabia-135)" } : undefined}
    >
      <Icono size={16} />
      {label}
    </button>
  );
}
