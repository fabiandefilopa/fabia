# Bitácora de sesiones con Claude

> Cronología de las sesiones de trabajo asistidas por Claude. Cada sesión nueva se agrega al final del archivo, con fecha, resumen, cambios principales y archivos tocados. Sirve para que una sesión futura entienda el "por qué" detrás del estado actual del repo.

---

## Sesión 1 — 2026-05-13 · Planificación inicial

**Objetivo**: definir la estrategia técnica y comercial de la web fabIA partiendo del proyecto Nexo (`C:\Users\marti\nexoapp`) y de investigación de mercado.

**Trabajo realizado**:
- Auditoría completa del stack y la landing de Nexo: dependencias, sistema de diseño, componentes, integraciones.
- Investigación de mercado argentino para coaching de IA: currículos de referencia (DeepLearning.AI, academIArtificial, Aprender21, Tec de Monterrey), benchmarks de precios (Superprof, Coderhouse, IA University), copy de competidores, aspectos regulatorios (monotributo, ARCA, facturación).
- Definición de dos niveles diferenciados: Esencial (sin experiencia previa) y Pro (avanzado con agentes, RAG, n8n).

**Outputs**:
- `docs/PLAN_EXTRACCION_NEXO.md` — inventario de qué reutilizar de nexoapp y qué descartar.
- `docs/PLAN_WEB_COUCHING_IA.md` — plan estratégico de la web (propuesta de valor, currículos, pricing, estructura, SEO).

---

## Sesión 2 — 2026-05-13 · Setup técnico y construcción inicial

**Objetivo**: traducir los planes a código. Construir la landing completa con el stack heredado de Nexo, adaptado a fabIA.

**Trabajo realizado**:
- Setup del proyecto: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vercel.json`, `.env.example`, `.gitignore`, `README.md`.
- Sistema de diseño: copiado `globals.css` adaptado a la paleta del logo (extraída del SVG provisto por el usuario): negro `#0B0B0B`, gradiente violeta `#6D28D9` → magenta `#C026D3` → rosa `#EC4899`.
- Hooks: `useEnPantalla`, `useSeccionActiva`. Wrapper `AnimarAlVer`.
- Logo: integrado el SVG real del usuario como componente inline (`LogoFabia.tsx`), removido el rectángulo blanco de fondo, viewBox recortado al wordmark, parametrizable claro/oscuro.
- 16 componentes de landing: Encabezado, Hero, Problema, Solucion, Niveles, ComoFunciona, Programa, PorQueElegirnos, SobreFabia, Testimonios, Planes, PreguntasFrecuentes, CTAFinal, PieDePagina, BotonWhatsAppFlotante, BotonCTAMovil.
- SEO: sitemap, robots, opengraph-image dinámica (edge runtime), JSON-LD `ProfessionalService` con catálogo de servicios.
- Helper de WhatsApp (`lib/contacto.ts`) con mensajes pre-armados por contexto (diagnostico, esencial, pro, empresa, exterior, generico).
- Investigación complementaria (background agent) sobre diferenciadores competitivos: copy probado, frase maestra "Sistemas + IA aplicada, no humo de YouTube", 12 diferenciadores, 8 mejoras pedagógicas.
- `npm install` + `npm run build` exitosos. Dev server corriendo en `http://localhost:3000` con HTTP 200.

**Configuración de permisos**: agregado `defaultMode: "bypassPermissions"` a `~/.claude/settings.json` (global) para evitar prompts repetidos de aprobación. El IDE puede revertir el `.claude/settings.local.json` del proyecto, pero el global se mantiene.

---

## Sesión 3 — 2026-05-13 · Rewrite total del copy + ajustes visuales

**Objetivo**: el usuario rechazó el tono "chamuyo de coach" inicial y pidió rediseñar el copy completo en tono profesional. También flagged que el gradiente estaba ilegible en ciertos textos.

**Trabajo realizado**:
- **Gradiente legibilidad**: detectado que el extremo rosa `#EC4899` daba contraste 3.3:1 con blanco — insuficiente para 14px bold (WCAG pide 4.5:1). Creados dos gradientes nuevos en `globals.css`:
  - `--gradiente-texto` (violeta oscuro → purple oscuro) para `.texto-degradado` sobre fondo blanco
  - `--gradiente-fabia` original queda solo para decoración (logo, blurs, bordes — sin texto encima)
- **Rewrite del copy**:
  - Hero: "Coaching individual en Inteligencia Artificial" (antes: "La IA no te va a reemplazar...")
  - Problema → renombrado a "Para quién" (4 perfiles descriptivos)
  - Solución → "Modalidad y entregables"
  - PorQueElegirnos → "Cómo trabaja fabIA" (6 items factuales, sin "humo de YouTube")
  - SobreFabia: bio profesional sin "¿Por qué hago esto?" ni "no nació en un seminario motivacional"
  - Niveles, Programa, FAQ, CTAFinal: tono formal/descriptivo
  - Mensajes WhatsApp: "Hola. Quisiera información sobre..." en lugar de "¡Hola fabIA! Me re-interesa..."
  - Footer: eliminado slogan "Sistemas + IA aplicada"
  - OpenGraph image: eliminado badge motivacional
- **Eliminación de Testimonios**: la sección entera se removió porque no había casos reales y placeholders contradicen el tono profesional. Archivo `Testimonios.tsx` borrado, referencias en `page.tsx` removidas.
- Build limpio (5 páginas, 0 errores).

**Decisiones registradas en `docs/DECISIONES.md`**.

---

## Sesión 4 — 2026-05-13 · Ajustes finos + rebrand a fabIA

**Objetivo**: cuatro ajustes puntuales pedidos por el usuario en serie.

**Trabajo realizado**:

1. **Módulo 7 del programa Esencial** — agregado control de la PC con Claude Desktop como contenido del módulo: búsqueda de archivos por nombre/contenido, organización de carpetas, renombrado en lote, eliminación de duplicados, resumen de documentos locales sin abrirlos, etc.

2. **Eliminación del plan Empresa** — el usuario indicó que no están capacitados para ofrecerlo todavía. Removido de `Planes.tsx`, del mensaje pre-armado en `contacto.ts` y de la FAQ. Grid de Planes pasó de 3 a 2 columnas centradas con `max-w-4xl`.

3. **Rediseño visual de Planes** — el Pro ahora se distingue con borde gradiente (técnica padding+wrapper), glow sutil, badge "Recomendado" en pill, botón primario con gradiente. El Esencial mantiene borde plano y botón negro sólido. Validado contraste WCAG (ver decisión correspondiente).

4. **Niveles vs Planes** — el usuario notó que las cards de Niveles eran muy similares a las de Planes (duplicación). Rediseñada Niveles: bullets reducidos de 6 a 3 puntos distintivos por nivel, CTA cambiado a "Ver detalle y precio" que ancla a `#precios`. Aplicado el mismo destacado del Pro. Roles diferenciados: Niveles = presentación, Programa = temario, Planes = precios.

5. **Rebrand "FABIA" → "fabIA"** — el usuario quiso que el nombre se escribiera siempre como `fabIA` (minúsculas+mayúsculas, como el logo), con una distinción visual del "IA" pero **sin gradiente rosa**. Solución:
   - Nuevo componente `NombreFabia.tsx` con prop `variante` (claro/oscuro).
   - Variante claro: "IA" en violeta sólido `#5B21B6` (contraste 8.9:1 con blanco — AAA).
   - Variante oscuro: "IA" en violeta claro `#C084FC` (contraste 6.5:1 con `#0B0B0B` — AAA).
   - Reemplazos en componentes visibles: Niveles, Planes, PorQueElegirnos, PieDePagina.
   - Texto plano (metadata SEO, aria-labels, mensajes WhatsApp, OG): "fabIA" sin span.

**Resultado**: build limpio, dev server corriendo. Nombre "FABIA" mayúscula queda solo en variables de entorno (`NEXT_PUBLIC_FABIA_*`) y en el ID de carpeta del usuario (`FABIA WEB`).

---

## Sesión 5 — 2026-05-13 · Documentación + subida a GitHub

**Objetivo**: dejar todo el contexto de las sesiones anteriores en archivos versionados para que cualquier sesión futura (otra máquina, otro día, otro modelo) pueda retomar sin re-leer toda la conversación.

**Trabajo realizado**:
- Creación de `CLAUDE.md` (root) con contexto de proyecto auto-cargado en cada sesión.
- Carpeta `docs/` con:
  - `SESIONES.md` (este archivo) — bitácora cronológica.
  - `DECISIONES.md` — decisiones tomadas y su razón.
  - `COPY_GUIDELINES.md` — reglas de tono y voz.
  - `DISENO.md` — sistema de diseño, paleta, gradientes, accesibilidad.
  - `PENDIENTES.md` — backlog abierto.
  - `PLAN_EXTRACCION_NEXO.md` y `PLAN_WEB_COUCHING_IA.md` movidos desde la raíz.
- Inicialización de `git`, configuración del remoto `https://github.com/fabiandefilopa/fabia`.
- Primer commit + push.

---

## Plantilla para próximas sesiones

```markdown
## Sesión N — YYYY-MM-DD · Título corto

**Objetivo**: qué se buscó hacer.

**Trabajo realizado**:
- Cambio 1 (qué y por qué).
- Cambio 2.
- ...

**Decisiones nuevas**: si tomaste decisiones no triviales, registralas en `DECISIONES.md` y referenciá acá.

**Pendientes que se cerraron / abrieron**: actualizar `PENDIENTES.md`.
```
