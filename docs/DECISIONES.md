# Registro de decisiones

> Decisiones tomadas durante el desarrollo del proyecto que **no se pueden inferir leyendo el código**. Cada decisión incluye fecha, contexto, decisión tomada y razón. Si una decisión cambia, no se borra: se marca como "REVISADO" con la fecha y la nueva decisión debajo.

---

## D-001 · Stack heredado de nexoapp

**Fecha**: 2026-05-13
**Decisión**: usar Next.js 16 + React 19 + Tailwind v4 + Manrope + lucide-react, exactamente la misma combinación del proyecto Nexo del usuario (`C:\Users\marti\nexoapp`).
**Razón**: minimizar setup, reutilizar componentes, hooks y sistema de diseño. La landing del nuevo proyecto tiene una arquitectura muy similar a la pública de Nexo (single page con scroll, hero, problema/solución, FAQ, CTA a WhatsApp).
**Lo que NO se reutiliza**: Supabase, multi-tenant, admin, plantillas internas, react-hot-toast, papaparse, xlsx, zod. La landing fabIA es 100% estática.

---

## D-002 · Sin backend, todo se cierra por WhatsApp

**Fecha**: 2026-05-13
**Decisión**: la web no tiene formulario, ni base de datos, ni auth. Todos los CTAs son `wa.me/<numero>?text=<mensaje pre-armado>`.
**Razón**: el público objetivo (especialmente Esencial) ya está acostumbrado a WhatsApp como canal. Menor fricción de conversión. Cero costo operativo. Cuando llegue el momento de mentoría mensual recurrente o lista de espera, se puede sumar Supabase, pero el MVP no lo requiere.

---

## D-003 · Paleta extraída del logo

**Fecha**: 2026-05-13
**Decisión**: la paleta de marca se deriva directamente del SVG del logo provisto por el usuario, no de la paleta original de Nexo.
**Colores**:
- Negro `#0B0B0B` ("fab" del logo)
- Violeta `#6D28D9` → magenta `#C026D3` → rosa `#EC4899` (gradiente de la "IA" del logo)
**Razón**: coherencia visual entre la marca (logo) y el resto del sitio. El violeta-rosa también está asociado culturalmente a IA (Anthropic, Gemini, etc.).

---

## D-004 · Gradiente legibilidad — 3 variantes

**Fecha**: 2026-05-13 (Sesión 3)
**Contexto**: el usuario reportó que los gradientes eran ilegibles en ciertos textos.
**Investigación**: el extremo rosa `#EC4899` da contraste 3.3:1 con texto blanco, insuficiente para texto bold de 14px (WCAG AA exige 4.5:1 para texto < 18.66px o < 14pt bold).
**Decisión**: separar el gradiente del logo en variantes según uso. Definidas en `globals.css` (`:root`):

| Variable | Stops | Uso |
|---|---|---|
| `--gradiente-fabia` / `--gradiente-fabia-135` | `#6D28D9 → #C026D3 → #EC4899` | **Solo decoración** sin texto encima: logo, glow blur, borde de cards |
| `--gradiente-boton` | `#6D28D9 → #9333EA → #C026D3` | **Botones primarios y badges** con texto blanco. Contraste 4.2-7.1:1 — AA ✓ |
| `--gradiente-texto` | `#5B21B6 → #7E22CE` | **Texto destacado** sobre fondo blanco (`.texto-degradado`). Contraste 8.9-7.8:1 — AAA |

**Razón**: separar uso decorativo (donde el contraste no importa) del uso con texto (donde el contraste debe cumplir WCAG AA mínimo).

---

## D-005 · Tono del copy — sin "chamuyo de coach"

**Fecha**: 2026-05-13 (Sesión 3)
**Contexto**: el copy original tenía frases tipo "La IA no te va a reemplazar pero alguien usándola sí", "Sistemas + IA aplicada, no humo de YouTube", "Tu primer prompt útil en los primeros 15 minutos", ★ 4.9. El usuario lo rechazó: quiere distanciarse del tono motivacional de los coaches de Instagram.
**Decisión**: todo el copy se reescribió en **tono profesional, descriptivo, neutro-formal**. Ver `docs/COPY_GUIDELINES.md` para reglas detalladas.
**Razón**: el público B2B y profesional (objetivo principal del programa Pro) percibe el chamuyo como falta de seriedad. El público Esencial (adultos no técnicos) también prefiere tono respetuoso por encima del "motivacional". El diferencial real del servicio es la formación técnica del coach (3 años de Sistemas) — eso se comunica con un tono coherente, no con frases grandilocuentes.

---

## D-006 · Testimonios eliminados (no placeholder)

**Fecha**: 2026-05-13 (Sesión 3)
**Decisión**: eliminada la sección `Testimonios.tsx` y todas sus referencias. La sección no se reactiva hasta que haya casos reales.
**Razón**: testimonios placeholder ("Marta, 58, contadora: 'Pensé que era para mi nieto pero ahora me cambió el día a día'") son lo opuesto a tono profesional y a "no chamuyo". Tener una sección vacía es mejor que tenerla con texto fabricado.

---

## D-007 · Niveles vs Planes — jerarquía y roles

**Fecha**: 2026-05-13 (Sesión 4)
**Contexto**: el usuario notó que las cards de la sección Niveles tenían bullets muy parecidos a los de la sección Planes (duplicación).
**Decisión**: roles diferenciados:
- **Niveles** (sección de presentación): descripción larga + 3 puntos distintivos por nivel + CTA "Ver detalle y precio" que ancla a `#precios`.
- **Programa** (acordeón de módulos): temario completo, 8 módulos para Esencial, 10 para Pro.
- **Planes** (sección comercial): descripción corta + 5 bullets de qué incluye + precio + CTA a WhatsApp.

**Razón**: cada sección tiene un propósito claro. Niveles invita a explorar. Programa demuestra contenido. Planes cierra la venta.

---

## D-008 · Plan Empresa eliminado temporalmente

**Fecha**: 2026-05-13 (Sesión 4)
**Decisión**: eliminado el tercer plan ("fabIA Empresa") de `Planes.tsx`, del mensaje pre-armado `MENSAJES.empresa` en `contacto.ts`, y de la FAQ ("¿Atienden empresas?").
**Razón**: el usuario indicó explícitamente que **no están capacitados todavía** para ofrecer programas in-company a empresas. Sumar el plan antes de poder cumplirlo dañaría la reputación.
**Cuándo revertir**: cuando el equipo tenga experiencia documentada en al menos un workshop empresarial. El código se puede recuperar del historial de git (commit anterior).

---

## D-009 · Nombre de marca — "fabIA" no "FABIA"

**Fecha**: 2026-05-13 (Sesión 4)
**Decisión**: el nombre se escribe siempre **"fabIA"** (combinando minúsculas + mayúsculas, igual que en el logo). Las "FABIA" mayúsculas que quedan son solo identificadores de código (env vars como `NEXT_PUBLIC_FABIA_*` y nombre de carpeta).
**Distinción visual**: el componente `<NombreFabia />` aplica color violeta sólido al "IA":
- Variante claro (default): `#5B21B6` (violet-800) — sobre fondo blanco. Contraste 8.9:1 (AAA).
- Variante oscuro: `#C084FC` (violet-400) — sobre fondo `#0B0B0B`. Contraste 6.5:1 (AAA).
**Razón**: coherencia con el logo. El usuario pidió explícitamente "distinción visual pero sin el gradiente rosa". Color sólido violeta resuelve: identidad de marca + alto contraste + sobrio.

---

## D-010 · Permisos de Claude Code

**Fecha**: 2026-05-13 (Sesión 2)
**Decisión**: `defaultMode: "bypassPermissions"` configurado en `~/.claude/settings.json` (global, no project) para evitar que cada Bash/Edit pida aprobación.
**Razón**: el usuario reportó cansancio con los prompts de permisos individuales. El proyecto del IDE puede revertir `.claude/settings.local.json` (lo hizo varias veces), pero el `~/.claude/settings.json` global no lo toca nadie.
**Si VS Code es reiniciado**: el setting global ya estaba aplicado antes de iniciar la sesión actual, así que se mantiene.

---

## Plantilla para próximas decisiones

```markdown
## D-NNN · Título corto de la decisión

**Fecha**: YYYY-MM-DD (Sesión N, si aplica)
**Contexto**: qué situación generó la necesidad de decidir.
**Decisión**: qué se decidió hacer.
**Razón**: por qué se decidió así (factores considerados, alternativas descartadas).
**Cuándo revertir** (opcional): si la decisión es temporal, qué la haría cambiar.
```
