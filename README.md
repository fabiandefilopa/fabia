# fabIA — Coaching individual en Inteligencia Artificial

Web pública del servicio **fabIA**: coaching uno a uno en Inteligencia Artificial para Argentina. Dos programas según el punto de partida:

- **Esencial** — para personas sin experiencia previa con IA (desde crear la cuenta hasta uso aplicado).
- **Pro** — para usuarios habituales que quieren prompt engineering avanzado, RAG, agentes y automatización con n8n.

Single-page estática. Todos los CTAs llevan a WhatsApp con un mensaje pre-armado.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript 5
- Tailwind CSS v4 · Manrope (Google Fonts) · lucide-react
- Deploy en Vercel (region `gru1` — São Paulo)

## Desarrollo

```bash
npm install
cp .env.example .env.local   # completar NEXT_PUBLIC_FABIA_WHATSAPP con el número real
npm run dev                  # http://localhost:3000
```

Build de producción:

```bash
npm run build
npm run start
```

## Documentación

> **Antes de hacer cambios estructurales, leé la documentación.** Especialmente las guías de tono (la web tiene un estilo deliberado y no se debe romper).

| Documento | Contenido |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Contexto auto-cargado al iniciar una sesión con Claude. Stack, convenciones, marca, pendientes resumidos. |
| [`docs/SESIONES.md`](docs/SESIONES.md) | Bitácora cronológica de sesiones de desarrollo y qué se hizo en cada una. |
| [`docs/DECISIONES.md`](docs/DECISIONES.md) | Registro de decisiones tomadas y su razón (lo que no se puede inferir leyendo el código). |
| [`docs/COPY_GUIDELINES.md`](docs/COPY_GUIDELINES.md) | Reglas de tono y voz. **Obligatorio leer antes de escribir copy nuevo.** |
| [`docs/DISENO.md`](docs/DISENO.md) | Sistema de diseño: paleta, gradientes, contraste WCAG, componentes utilitarios. |
| [`docs/PENDIENTES.md`](docs/PENDIENTES.md) | Backlog abierto y decisiones a tomar. |
| [`docs/PLAN_EXTRACCION_NEXO.md`](docs/PLAN_EXTRACCION_NEXO.md) | Qué se reutilizó del proyecto Nexo del autor. |
| [`docs/PLAN_WEB_COUCHING_IA.md`](docs/PLAN_WEB_COUCHING_IA.md) | Plan estratégico original (mercado, currículos, pricing). Algunas partes están desactualizadas. |

## Estructura

```
src/
├── app/
│   ├── layout.tsx        — root + metadata + JSON-LD
│   ├── globals.css       — sistema de diseño
│   ├── page.tsx          — composición de la landing
│   ├── sitemap.ts, robots.ts, opengraph-image.tsx
├── componentes/          — secciones de la landing
├── hooks/                — useEnPantalla, useSeccionActiva
└── lib/contacto.ts       — helper de enlaces WhatsApp

docs/                     — toda la documentación de proyecto
public/                   — favicons + logo SVG
```

## Convenciones rápidas

- Código y nombres en **español** (igual que el proyecto Nexo de origen).
- El nombre de marca es **fabIA** (no FABIA). Usar el componente `<NombreFabia />` en texto visible para la distinción visual del "IA" en violeta sólido.
- Copy en tono **profesional/neutro**, sin "chamuyo de coach". Ver `docs/COPY_GUIDELINES.md` antes de redactar.
- Todo el contacto se cierra por WhatsApp. La web no tiene formulario ni backend.

## Variables de entorno

```env
NEXT_PUBLIC_FABIA_WHATSAPP=549XXXXXXXXXX
NEXT_PUBLIC_FABIA_DOMINIO=fabia.com.ar
NEXT_PUBLIC_FABIA_EMAIL=hola@fabia.com.ar
NEXT_PUBLIC_FABIA_INSTAGRAM=fabia.coaching
```
