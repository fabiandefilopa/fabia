# CLAUDE.md — Contexto del proyecto fabIA

> Este archivo se carga automáticamente al iniciar una sesión con Claude Code en este repositorio. Contiene el contexto mínimo necesario para retomar el trabajo sin tener que releer la historia. Si vas a hacer cambios estructurales, actualizalo.

## Qué es fabIA

Web pública del servicio **fabIA** — coaching individual en Inteligencia Artificial para el público de Argentina. Dos programas:

- **Esencial** — para personas sin experiencia previa con IA (desde crear la cuenta hasta uso aplicado).
- **Pro** — para usuarios habituales que quieren prompt engineering avanzado, RAG, agentes, n8n.

Modalidad: 100% online (Google Meet o Zoom), individual, con material entregado y soporte por WhatsApp. La web es un single-page estático, sin backend — todos los CTAs llevan a WhatsApp con mensaje pre-armado.

## Stack

- **Next.js 16.1.6** (App Router) · **React 19.2.3** · **TypeScript 5**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`) + CSS variables en `globals.css`
- **Manrope** (Google Fonts) · **lucide-react** (iconos)
- Deploy: **Vercel** (region `gru1` — São Paulo)
- Sin backend, sin base de datos, sin auth

## Estructura

```
src/
├── app/
│   ├── layout.tsx           — root layout, Manrope, metadata, JSON-LD
│   ├── globals.css          — sistema de diseño (paleta + utilidades CSS)
│   ├── page.tsx             — composición de la landing
│   ├── sitemap.ts, robots.ts, opengraph-image.tsx
├── componentes/             — secciones de la landing (cada archivo es una sección)
├── hooks/                   — useEnPantalla, useSeccionActiva
└── lib/
    └── contacto.ts          — helper de enlaces WhatsApp + mensajes pre-armados

docs/                        — documentación de proyecto (leer antes de empezar)
├── PLAN_EXTRACCION_NEXO.md  — qué se reutilizó del proyecto nexoapp
├── PLAN_WEB_COUCHING_IA.md  — plan estratégico original del sitio
├── SESIONES.md              — bitácora cronológica de sesiones con Claude
├── DECISIONES.md            — decisiones tomadas y su razón
├── COPY_GUIDELINES.md       — reglas de tono y voz del copy
├── DISENO.md                — sistema de diseño, colores, accesibilidad
└── PENDIENTES.md            — backlog de cosas abiertas
```

## Comandos

```bash
npm install          # instalar deps
npm run dev          # http://localhost:3000
npm run build        # build de producción (verificar antes de commits grandes)
npm run lint
```

## Convenciones

### Nombres en código (español)

El código y nombres de archivos están en **español**, igual que el proyecto Nexo del que se reutilizó la base.
- Componentes: `PascalCase` en español (`Encabezado`, `PreguntasFrecuentes`, `BotonWhatsAppFlotante`)
- Hooks: `camelCase` en español con prefijo `use` (`useEnPantalla`, `useSeccionActiva`)
- Helpers / vars: `camelCase` en español (`enlaceWhatsApp`, `seccionActiva`)
- Comentarios: español

### Componentes

- Cada sección visible de la landing = un archivo en `src/componentes/`
- Server components por default; `"use client"` solo si hay estado, hooks de browser o IntersectionObserver
- Animar entradas con `<AnimarAlVer>` (wrapper basado en IntersectionObserver)
- Las clases largas de Tailwind están inline (no `cn()`, no `clsx`) para mantener simplicidad

### Sistema de diseño

**Tipografía**: Manrope (400/500/600/700/800). Hereda peso del contexto.

**Paleta** (de la marca, extraída del logo):
- Negro `#0B0B0B` — texto y "fab" del logo
- Violeta `#6D28D9` → magenta `#C026D3` → rosa `#EC4899` — gradiente del logo
- `--violeta-texto: #5B21B6` — violeta sólido para énfasis (íconos, links, "IA" del nombre)

**Gradientes** (4 variantes — usar el correcto según contexto):
- `--gradiente-fabia` / `--gradiente-fabia-135` — gradiente del logo (violeta→rosa claro). **Solo decoración** (blur de fondo, borde de cards, logo). No usar con texto encima.
- `--gradiente-boton` — violeta→magenta oscuro `#6D28D9 → #9333EA → #C026D3`. Para **botones primarios y badges** con texto blanco encima (contraste AA verificado).
- `--gradiente-texto` — violeta-purple oscuro `#5B21B6 → #7E22CE`. Para **texto destacado** sobre blanco con `.texto-degradado`.

**Marca textual** — el nombre se escribe como `fabIA` (no "FABIA"). El componente `<NombreFabia />` aplica color violeta sólido al "IA":
- Variante claro (default): IA en `#5B21B6` (sobre fondo blanco)
- Variante oscuro: IA en `#C084FC` (sobre fondo oscuro como footer)

### Tono del copy (CRÍTICO)

Lee `docs/COPY_GUIDELINES.md` antes de escribir cualquier texto. Reglas resumidas:

- **Profesional, descriptivo, neutro-formal.** Como una página de servicio profesional, no como un curso de Instagram.
- **No chamuyo de coach**: prohibido tipo "La IA no te va a reemplazar pero alguien usándola sí", "tu primer prompt útil en 15 minutos", "sin humo de YouTube", "te respondo yo no un bot", "★ 4.9", "⭐ Más elegido".
- **No promesas grandilocuentes**. Hablar de qué incluye el servicio, no de transformación personal.
- **Voseo argentino sí, lunfardo no.**
- **No emojis** en el copy (solo iconografía vía lucide-react).
- **No testimonios placeholder/fake**. Si no hay reales, no hay sección.
- **Mensajes WhatsApp en tono formal**: "Hola. Quisiera información sobre..." (no "¡Hola fabIA! Me re-interesa...")

### Variables de entorno

`.env.local` (no se commitea):
```
NEXT_PUBLIC_FABIA_WHATSAPP=549XXXXXXXXXX   # sin '+', con código país
NEXT_PUBLIC_FABIA_DOMINIO=fabia.com.ar
NEXT_PUBLIC_FABIA_EMAIL=hola@fabia.com.ar
NEXT_PUBLIC_FABIA_INSTAGRAM=fabia.coaching
```

## Pendientes conocidos

Ver `docs/PENDIENTES.md` para el backlog completo. Críticos:
- [ ] Reemplazar `NEXT_PUBLIC_FABIA_WHATSAPP` por número real
- [ ] Reemplazar la "F" placeholder de SobreFabia por foto profesional del coach
- [ ] Comprar dominio + configurar Vercel + DNS
- [ ] Sumar testimonios reales (sección eliminada hasta tenerlos)
- [ ] Re-incorporar plan Empresa cuando estén capacitados

## Cómo retroalimentar esta documentación

**Al terminar cualquier sesión** que haya generado cambios materiales:

1. **Actualizá `docs/SESIONES.md`** — agregá un bloque al final con fecha, resumen y archivos modificados/creados.
2. **Actualizá `docs/DECISIONES.md`** — si tomaste una decisión que un futuro Claude no podría inferir leyendo el código, registrala (con la razón).
3. **Actualizá `docs/PENDIENTES.md`** — marcá los TODOs cerrados, agregá los nuevos.
4. **Actualizá `CLAUDE.md`** (este archivo) — solo si cambió algo estructural: stack, convenciones, decisiones de marca, etc. No lo uses como bitácora — es contexto vivo.
5. **Hacé commit con mensaje descriptivo.** Convención: presente, en español, conciso. Ej: `agrega NombreFabia con violeta sólido para la "IA"`.

El objetivo de esta documentación es que **otra sesión de Claude (en otra máquina, otro día, otro modelo) pueda retomar el trabajo sin tener que releer toda la conversación**. Si te encontrás explicando algo dos veces, ese algo va a la documentación.
