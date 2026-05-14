# PLAN 1 — Extracción de Nexo → Base técnica para FABIA

> **Objetivo**: clonar el stack, el sistema de diseño y la arquitectura de la **landing pública de nexoapp** (en `C:\Users\marti\nexoapp`) para reutilizarlos en la web de coaching de IA "FABIA". **No se copian las plantillas internas de la app** (dashboard, multi-tenant, supabase, plantillas demo) — solo lo que compone la página principal pública.
>
> Este documento describe **qué traer, de dónde y cómo recortar lo innecesario**. La implementación se ejecuta después siguiendo el `PLAN_WEB_COUCHING_IA.md`.

---

## 1. Stack técnico a reutilizar

| Categoría | Decisión |
|---|---|
| Framework | **Next.js 16.1.6** (App Router) |
| UI | **React 19.2.3** + **React DOM 19.2.3** |
| Tipado | **TypeScript 5** (`strict: true`, target `ES2017`, module `bundler`) |
| Estilos | **Tailwind CSS v4** (via `@tailwindcss/postcss`) + CSS variables en `globals.css` |
| Iconos | **lucide-react 0.564.0** |
| Tipografía | **Manrope** (Google Fonts) cargada vía `next/font/google` |
| Linting | ESLint 9 + `eslint-config-next` |
| Hosting | **Vercel** (region `gru1` São Paulo — baja latencia para Argentina) |

### Dependencias finales del `package.json` para FABIA

```jsonc
{
  "dependencies": {
    "next": "^16.1.6",
    "react": "^19.2.3",
    "react-dom": "^19.2.3",
    "lucide-react": "^0.564.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "tailwindcss": "^4",
    "typescript": "^5",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/node": "^20",
    "eslint": "^9",
    "eslint-config-next": "^16.1.6"
  }
}
```

### Dependencias de nexo a DESCARTAR (no se usan en la landing pública)

- `@supabase/supabase-js` y `@supabase/ssr` → FABIA no tiene backend ni auth.
- `papaparse`, `xlsx` → CSV/Excel solo para dashboard interno.
- `zod` → solo validaciones admin.
- `react-hot-toast` → solo dashboard.
- `@react-google-maps/api` → no se usa.
- `server-only` → no se usa.

---

## 2. Sistema de diseño (extracción literal de `globals.css`)

### 2.1 Paleta de colores actual de Nexo

```
--primario:           #0B0B0B   /* negro principal */
--acento:             #2563EB   /* azul */
--color-acento-dark:  #1D4ED8   /* azul oscuro */
--fondo:              #FFFFFF
--fondo-alt:          #F5F5F5
--texto:              #0B0B0B
--texto-secundario:   #4B5563
--texto-claro:        #4B5563
--borde:              #E5E7EB
--blanco:             #FFFFFF
--negro:              #1A1A1A
--exito:              #22C55E
--error:              #EF4444
--color-amarillo:     #EAB308
--color-naranja:      #F97316
/* gradiente acento: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%) */
```

> ⚠️ **Decisión pendiente** (ver `PLAN_WEB_COUCHING_IA.md` §2.1): se propone **mantener la misma paleta** (azul-morado encaja muy bien con el branding de "IA / inteligencia") con ajustes finos. La estructura CSS no cambia — solo los hex en `:root`.

### 2.2 Tipografía

- **Familia**: Manrope (Google Fonts)
- **Pesos**: `400, 500, 600, 700, 800`
- **Variable CSS**: `--font-manrope` (asignada a `--font-principal` y `--font-sans`)
- **Carga**: `import { Manrope } from "next/font/google"` en `src/app/layout.tsx`

### 2.3 Radios y sombras

```
--radio-grande:    24px
--radio-medio:     16px
--radio-completo:  9999px

--sombra-sm:    0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)
--sombra-md:    0 4px 12px rgba(0,0,0,.07), 0 2px 4px rgba(0,0,0,.04)
--sombra-lg:    0 10px 30px rgba(0,0,0,.1), 0 4px 10px rgba(0,0,0,.04)
--sombra-acento: 0 4px 20px rgba(37, 99, 235, .25)
```

### 2.4 Utilidades CSS reutilizables (definidas en `globals.css`)

| Clase | Función |
|---|---|
| `.animar-entrada` / `.animar-entrada.visible` | Fade-in + translate-y al entrar en viewport |
| `.tarjeta-elevable` | Card con hover lift (`translateY(-4px)` + sombra) |
| `.boton-primario` | Gradiente 135° azul→morado + sombra acento + scale al active |
| `.boton-secundario` | Borde claro + hover bg `#F5F5F5` |
| `.menu-mobile-enter` / `.abierto` | Acordeón de menú mobile (max-height + opacity) |
| `.fondo-hero-decoracion::before/::after` | Gradientes radiales decorativos (azul + morado) |
| `.fondo-cta-decoracion::before` | Línea horizontal azul centrada |
| `.texto-degradado-acento` | Texto con gradiente azul→morado (clip de fondo) |

**Acción para FABIA**: copiar `globals.css` íntegro. Solo se ajustarán los hex en `:root` si se decide variar la paleta.

---

## 3. Estructura de archivos a copiar

### 3.1 Configuración (raíz del proyecto)

| Archivo nexo | Acción en FABIA |
|---|---|
| `package.json` | Reescribir con dependencias del §1 + nombre/versión propios |
| `next.config.ts` | **Recortar**: eliminar redirects de `/admin` (multi-tenant), eliminar `remotePatterns` de `*.supabase.co`. Mantener headers de seguridad y cache para assets estáticos |
| `tsconfig.json` | Mantener tal cual. **Eliminar** los path aliases `@burger/*`, `@durand/*`, etc. (plantillas internas). Conservar `@/*` → `./src/*` |
| `postcss.config.mjs` | Copiar literal |
| `eslint.config.mjs` | Copiar literal |
| `vercel.json` | Copiar literal (mantener region `gru1`) |
| `.env.example` | **Recortar**: solo `NEXT_PUBLIC_ROOT_DOMAIN` y agregar `NEXT_PUBLIC_FABIA_WHATSAPP` |
| `next-env.d.ts` | Lo regenera Next al primer build |

### 3.2 `src/` — estructura final propuesta

```
src/
├── app/
│   ├── layout.tsx              ← root layout (Manrope, metadata, viewport)
│   ├── globals.css             ← sistema de diseño completo
│   ├── page.tsx                ← composición de secciones de la landing
│   └── (opcional) sitemap.ts, robots.ts, opengraph-image.tsx (mejoras)
├── componentes/                ← landing components (renombrar y adaptar)
│   ├── Encabezado.tsx
│   ├── Hero.tsx                (ex HeroInicio.tsx)
│   ├── Problema.tsx
│   ├── Solucion.tsx
│   ├── Niveles.tsx             (NUEVO — reemplaza Plantillas.tsx)
│   ├── ComoFunciona.tsx
│   ├── Programa.tsx            (NUEVO — acordeón temario por nivel)
│   ├── SobreFabia.tsx          (NUEVO)
│   ├── Testimonios.tsx         (NUEVO)
│   ├── Planes.tsx              (adaptar a 3 paquetes)
│   ├── PreguntasFrecuentes.tsx
│   ├── CTAFinal.tsx            (nueva sección, extraer de PieDePagina.tsx)
│   ├── PieDePagina.tsx
│   ├── BotonCTAMovil.tsx
│   ├── BotonWhatsAppFlotante.tsx (NUEVO — siempre visible)
│   ├── AnimarAlVer.tsx
│   └── LogoFabia.tsx           (ex LogoHorizontal.tsx — rediseño SVG)
└── hooks/
    ├── useEnPantalla.ts        ← IntersectionObserver
    └── useSeccionActiva.ts     ← detector de sección activa al scroll
```

### 3.3 `public/` — assets

| Asset | Acción |
|---|---|
| `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png` | **Reemplazar** por favicons de FABIA |
| `icon-192.png`, `icon-512.png` | **Reemplazar** por iconos de FABIA |
| `logo.svg` | **Reemplazar** por logo FABIA (mismo formato SVG inline) |
| `manifest.json` | Reescribir: nombre "FABIA", start_url `/`, theme_color a definir |
| `sw.js` | **Eliminar** (FABIA no requiere PWA por ahora) |
| `img/plantillas/*.png` | **Eliminar** (eran demos de templates de Nexo). Sustituir por mockups/screenshots de IA en uso (ChatGPT, Claude, n8n) o ilustraciones del coach |

---

## 4. Mapeo sección por sección: Nexo → FABIA

| Sección de Nexo | Archivo | Equivalente en FABIA | Cambios necesarios |
|---|---|---|---|
| Header sticky con nav anchor + CTA | `Encabezado.tsx` | Header FABIA | Cambiar logo, items: Niveles / Cómo funciona / Programa / Precios / FAQ. CTA → WhatsApp |
| Hero con badge + headline degradado + 2 CTAs + mockups | `HeroInicio.tsx` | `Hero.tsx` | Reemplazar mockups de browser+phone por **mockup de chat con IA + dashboard de agente** o ilustración del coach. Nuevo copy. |
| 3 cards de problemas | `Problema.tsx` | `Problema.tsx` | Mismo layout. Cambiar iconos lucide + textos a dolores del público IA (ver `PLAN_WEB_COUCHING_IA.md` §3) |
| 5 cards de soluciones | `Solucion.tsx` | `Solucion.tsx` | Mismo layout. Reemplazar por pilares de FABIA: personalizado, en argentino, hands-on, soporte WhatsApp, en vivo |
| 3 pasos + mockup admin | `ComoFunciona.tsx` | `ComoFunciona.tsx` | Reemplazar mockup de tabla de productos por mockup de **sesión Zoom con pantalla de ChatGPT compartida** o calendario de sesiones |
| Carrusel de plantillas con filtro de categorías | `Plantillas.tsx` | `Niveles.tsx` (NUEVA función) | **Reutilizar el patrón visual del carrusel** pero ahora muestra **2 cards grandes**: "FABIA Esencial (Principiante)" y "FABIA Pro (Avanzado)". El filtro de categorías se elimina; en su lugar, tabs que toggean entre los dos niveles. |
| Grid 4 col de 8 servicios | `Servicios.tsx` | Fusionar con `Solucion.tsx` o eliminar | Probablemente redundante; absorber lo útil en Solución |
| Card único de plan + CTA WhatsApp | `Planes.tsx` | `Planes.tsx` | Pasar de 1 plan a **3 paquetes** (Esencial / Pro / Empresa). Conservar la lógica `generarEnlaceWhatsApp()` |
| Accordion 8 FAQs | `PreguntasFrecuentes.tsx` | Igual | Reescribir las 8-12 preguntas con las del nicho coaching IA Argentina |
| CTA final con fondo dark + footer | `PieDePagina.tsx` | Dividir en `CTAFinal.tsx` + `PieDePagina.tsx` | Mismo diseño. Cambiar contactos, IG/redes |
| Floating CTA mobile | `BotonCTAMovil.tsx` | Igual + sumar `BotonWhatsAppFlotante.tsx` desktop | Conservar lógica scroll > 500px |

> **Lo que NO existe en Nexo y hay que construir desde cero** (siguiendo patrones de los componentes existentes):
> - `Programa.tsx` (acordeón doble con temario por nivel — usar mismo patrón de `PreguntasFrecuentes`)
> - `SobreFabia.tsx` (sección biografía/credenciales del coach)
> - `Testimonios.tsx` (grid de cards o slider con foto + texto + métrica)

---

## 5. Patrones de interacción reutilizables

### 5.1 Animaciones con IntersectionObserver

- Hook **`useEnPantalla(opciones)`** → devuelve `[ref, estaEnPantalla]`.
- Componente HOC **`<AnimarAlVer>`** → envuelve hijos y aplica `.animar-entrada` + agrega `.visible` cuando entra al viewport.
- **Aplicar a cada sección** de la landing para fade-in progresivo al scroll.

### 5.2 Nav scroll-spy

- Hook **`useSeccionActiva(["#niveles", "#programa", "#precios", "#faq"])`** → devuelve el id de la sección activa.
- Header usa esto para resaltar el link activo.

### 5.3 Acordeón FAQ

- Estado local `preguntaAbierta: number | null`.
- Animación con CSS grid (`grid-rows-[0fr]` → `grid-rows-[1fr]`) + opacity.
- Rotación de chevron al expandir.

### 5.4 WhatsApp como única vía de contacto

- Función pura `generarEnlaceWhatsApp(mensaje: string)` que devuelve `https://wa.me/{NUMERO}?text={encodeURIComponent(mensaje)}`.
- **Número FABIA**: pendiente de proporcionar. Definir como constante en `src/lib/contacto.ts`:
  ```ts
  export const NUMERO_WHATSAPP_FABIA = "549XXXXXXXXXX"; // sin '+', con código país
  ```
- Cada CTA pasa su propio mensaje pre-armado relevante al contexto (Esencial / Pro / Diagnóstico / Empresa).

---

## 6. Lo que NO se debe tocar / copiar de Nexo

| Origen | Por qué NO se copia |
|---|---|
| `src/app/admin/**` | Panel admin con autenticación Supabase |
| `src/app/api/**` | Endpoints de pedidos/turnos |
| `src/app/tenant/[slug]/**` | Sistema multi-tenant por subdominio |
| `src/middleware.ts` | Resolución de tenants + auth gate |
| `src/lib/supabase/**` | Cliente Supabase y queries |
| `src/lib/validations.ts` | Zod schemas de admin |
| `src/contexts/**` | Contextos de negocio/auth |
| `src/hooks/use{Productos, Pedidos, Turnos, Categorias, ...}` | Hooks de datos admin |
| `src/plantillas/**` | Plantillas internas de la app (burger, durand, etc.) |
| `src/app/(public)/plantillas/**` | Páginas demo de las plantillas |
| `public/img/plantillas/**` | Imágenes mockups de las plantillas |

> Si en el futuro FABIA necesita lista de espera, formulario o login, se puede añadir Supabase, pero **el MVP NO lo requiere** — todo el flujo se cierra por WhatsApp.

---

## 7. Configuraciones específicas a ajustar

### 7.1 `next.config.ts` (versión recortada para FABIA)

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SIN redirects multi-tenant
  // SIN remotePatterns supabase

  async headers() {
    return [
      {
        source: "/(.*\\.(svg|png|jpg|jpeg|webp|woff|woff2))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
```

### 7.2 `tsconfig.json` — recortar path aliases

Mantener solo:
```jsonc
"paths": { "@/*": ["./src/*"] }
```

### 7.3 Metadata del `layout.tsx`

```ts
export const metadata: Metadata = {
  title: "FABIA — Coaching de Inteligencia Artificial en Argentina",
  description:
    "Aprendé a usar IA en argentino. Coaching 1-a-1 personalizado para principiantes y profesionales avanzados. Sesión diagnóstico gratis.",
  icons: { /* favicon set */ },
  openGraph: {
    title: "FABIA — Coaching de IA en Argentina",
    description: "...",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = { viewportFit: "cover" };
```

`<html lang="es-AR">` se mantiene.

### 7.4 Añadir SEO básico (no existía en Nexo)

- `src/app/sitemap.ts` con la home + anchors.
- `src/app/robots.ts` con allow `/`.
- `src/app/opengraph-image.tsx` para preview en redes/WhatsApp.
- JSON-LD `Service` o `Course` schema en el `layout.tsx` para Google.

---

## 8. Checklist de extracción (orden recomendado de copia)

1. [ ] Crear estructura raíz: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vercel.json`, `.env.example`.
2. [ ] `npm install` con dependencias recortadas.
3. [ ] Copiar `src/app/layout.tsx` y `src/app/globals.css` (ajustar metadata y opcionalmente la paleta).
4. [ ] Copiar `src/hooks/useEnPantalla.ts` y `src/hooks/useSeccionActiva.ts`.
5. [ ] Copiar `src/componentes/AnimarAlVer.tsx` tal cual.
6. [ ] Copiar `LogoHorizontal.tsx` → renombrar a `LogoFabia.tsx` y reemplazar SVG.
7. [ ] Copiar y adaptar componentes uno por uno con los textos de FABIA (ver `PLAN_WEB_COUCHING_IA.md`).
8. [ ] Construir los componentes nuevos: `Niveles`, `Programa`, `SobreFabia`, `Testimonios`, `CTAFinal`, `BotonWhatsAppFlotante`.
9. [ ] Reemplazar assets de `public/` (favicons, logo, manifest).
10. [ ] Crear sitemap, robots, opengraph image, JSON-LD.
11. [ ] Probar build local (`npm run build`) y smoke test en navegador.
12. [ ] Deploy en Vercel (region `gru1`).

---

## 9. Resumen ejecutivo

- **Stack**: Next.js 16 + React 19 + Tailwind v4 + Manrope + lucide-react (idéntico a Nexo).
- **Diseño**: copiar `globals.css` íntegro, ajustar solo paleta si se decide variar.
- **Componentes**: 13 archivos copiables de `src/componentes/` + 2 hooks; **se descartan** todos los archivos de admin/tenant/supabase/plantillas.
- **Nuevos componentes a crear**: `Niveles`, `Programa`, `SobreFabia`, `Testimonios`, `CTAFinal`, `BotonWhatsAppFlotante` (usando los patrones existentes).
- **Backend**: ninguno. El sitio es estático + redirige todo el contacto a WhatsApp `wa.me`.
- **Esfuerzo estimado**: ~70% del trabajo es copia/adaptación, ~30% nuevos componentes y assets.
