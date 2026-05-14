// Renderiza el nombre de marca "fabIA" con la sección "IA" coloreada
// en violeta sólido. Hereda tamaño y peso del contexto (no impone tipografía).
//
// - variante "claro" (default): IA en #5B21B6 (violet-800), pensado para fondo blanco.
// - variante "oscuro": IA en #C084FC (violet-400), pensado para fondo oscuro.
//
// Ejemplos:
//   <NombreFabia />                    → fabIA
//   <NombreFabia /> Esencial           → fabIA Esencial
//   <NombreFabia variante="oscuro" />  → para footer / CTA oscuro

interface PropiedadesNombre {
  className?: string;
  variante?: "claro" | "oscuro";
}

export default function NombreFabia({
  className = "",
  variante = "claro",
}: PropiedadesNombre) {
  const colorIA = variante === "claro" ? "text-[#5B21B6]" : "text-[#C084FC]";

  return (
    <span className={className}>
      fab<span className={colorIA}>IA</span>
    </span>
  );
}
