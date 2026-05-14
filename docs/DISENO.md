# Sistema de diseño — fabIA

## Tipografía

**Familia única**: Manrope (Google Fonts), cargada con `next/font/google` en `layout.tsx`.

- Pesos disponibles: 400, 500, 600, 700, 800
- `display: swap`
- Variable CSS: `--font-manrope`

No hay una tipografía secundaria. Todo el sitio usa Manrope.

## Paleta

Definida en `src/app/globals.css`, `:root`. Extraída del logo SVG provisto por el usuario.

### Marca

| Variable | Hex | Uso |
|---|---|---|
| `--primario` | `#0B0B0B` | Texto principal, "fab" del logo, fondo oscuro del CTA final y footer |
| `--violeta` | `#6D28D9` | Inicio del gradiente del logo (violet-700) |
| `--magenta` | `#C026D3` | Centro del gradiente (fuchsia-600) |
| `--rosa` | `#EC4899` | Fin del gradiente (pink-500) |
| `--acento` | `#A855F7` | violet-500 — no muy usado; se prefiere `--violeta-texto` |
| `--violeta-texto` | `#5B21B6` | violet-800 — color sólido de énfasis (íconos, "IA" del nombre, bullets) |

### Neutrales

| Variable | Hex | Uso |
|---|---|---|
| `--fondo` | `#FFFFFF` | Fondo principal |
| `--fondo-alt` | `#F5F5F5` | Secciones alternas |
| `--fondo-oscuro` | `#0B0B0B` | CTA final, footer |
| `--texto` | `#0B0B0B` | Texto sobre blanco |
| `--texto-secundario` | `#4B5563` | Subtítulos, bullets, descripciones |
| `--texto-tenue` | `#9CA3AF` | Notas pequeñas, captions |
| `--borde` | `#E5E7EB` | Bordes de cards y separadores |
| `--borde-fuerte` | `#D1D5DB` | Bordes en hover |

### Estado

| Variable | Hex | Uso |
|---|---|---|
| `--exito` | `#10B981` | (reservado — no se usa actualmente) |
| `--error` | `#EF4444` | (reservado) |
| `--advertencia` | `#F59E0B` | (reservado) |

## Gradientes — guía de uso

Existen **4 variantes**. Usar el correcto según el contexto evita problemas de contraste.

### `--gradiente-fabia` / `--gradiente-fabia-135`

```css
linear-gradient(90deg|135deg, #6D28D9 0%, #C026D3 50%, #EC4899 100%)
```

**Solo decoración sin texto encima.**

✅ Logo SVG, blur de fondo del hero, borde gradiente de cards (technique con padding + wrapper), glow de fondo, decoraciones del CTA final.
❌ No usar como fondo de un botón con texto, ni para texto con clip de fondo en titulares grandes — el extremo rosa tiene contraste insuficiente.

### `--gradiente-boton`

```css
linear-gradient(135deg, #6D28D9 0%, #9333EA 50%, #C026D3 100%)
```

**Botones primarios y badges con texto blanco encima.**

Contraste blanco sobre cada stop:
- `#6D28D9` → 7.1:1 (AAA)
- `#9333EA` → 5.0:1 (AA)
- `#C026D3` → 4.2:1 (AA para texto bold ≥14px)

Usado por `.boton-primario` (global) y badge "Recomendado" en Niveles/Planes.

### `--gradiente-texto`

```css
linear-gradient(90deg, #5B21B6 0%, #7E22CE 100%)
```

**Texto destacado sobre fondo blanco.**

Aplicado vía `.texto-degradado`. Contraste 7.8-8.9:1 (AAA).

Usado en palabras-clave de titulares (ej: "Coaching individual en **Inteligencia Artificial**"), en los números de los pasos de "Cómo funciona".

### `.texto-degradado-claro`

Versión legible-en-oscuro de `--gradiente-fabia`. Solo para texto sobre fondo `#0B0B0B`. El fondo oscuro le da contraste suficiente al extremo rosa que en blanco no funciona.

## Sombras

| Variable | Valor |
|---|---|
| `--sombra-sm` | `0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)` |
| `--sombra-md` | `0 4px 12px rgba(0,0,0,.07), 0 2px 4px rgba(0,0,0,.04)` |
| `--sombra-lg` | `0 10px 30px rgba(0,0,0,.1), 0 4px 10px rgba(0,0,0,.04)` |
| `--sombra-acento` | `0 4px 20px rgba(168,85,247,.30)` |
| `--sombra-rosa` | `0 4px 20px rgba(236,72,153,.25)` |

Cards usan `shadow-xl` de Tailwind para el plan Pro destacado; el resto usa borde plano.

## Radios

| Variable | Valor |
|---|---|
| `--radio-pequeno` | `8px` |
| `--radio-medio` | `16px` |
| `--radio-grande` | `24px` |
| `--radio-completo` | `9999px` |

En Tailwind se usa `rounded-2xl` (16px), `rounded-3xl` (24px), `rounded-full` (pills).

## Utilidades CSS personalizadas

Definidas en `globals.css`:

| Clase | Función |
|---|---|
| `.animar-entrada` + `.visible` | Fade-in + translateY al entrar al viewport. Aplicar via `<AnimarAlVer>`. |
| `.tarjeta-elevable` | Hover lift (-4px) + sombra suave con tinte violeta |
| `.boton-primario` | Botón con `--gradiente-boton`, hover brillo + sombra acento, scale 0.98 al active |
| `.boton-secundario` | Botón gris/blanco con hover bg + border, scale 0.98 al active |
| `.texto-degradado` | Aplica `--gradiente-texto` con clip de fondo |
| `.texto-degradado-claro` | Para texto sobre fondo oscuro |
| `.menu-mobile-enter` + `.abierto` | Acordeón de menú mobile (max-height + opacity) |
| `.fondo-hero-decoracion` | Wrapper con pseudo-elementos blur radial (violeta + rosa) |
| `.fondo-cta-decoracion` | Línea horizontal violeta sutil arriba del CTA final |
| `.borde-gradiente` | Borde gradient via padding 2px + mask. Reemplazado en Planes/Niveles por wrapper directo con padding + child blanco |
| `.ocultar-scrollbar` | Oculta scrollbar en webkit + firefox |
| `.animar-pulso` | Animación de pulso suave (2.5s loop) |
| `.animar-flotar` | Float vertical 6px (4s loop) |
| `.gradiente-animado` | Gradient en movimiento horizontal (8s loop) |

## Accesibilidad

### Contraste WCAG

Verificado para los pares más críticos:

| Texto | Sobre | Contraste | WCAG |
|---|---|---|---|
| Blanco | `#6D28D9` (violet-700) | 7.1:1 | AAA |
| Blanco | `#C026D3` (fuchsia-600) | 4.2:1 | AA grande/bold |
| Blanco | `#EC4899` (pink-500) | 3.3:1 | ❌ Insuficiente |
| Blanco | `#0B0B0B` (primario) | 19.2:1 | AAA |
| `#0B0B0B` | `#FFFFFF` | 19.2:1 | AAA |
| `#4B5563` (gris) | `#FFFFFF` | 7.6:1 | AAA |
| `#5B21B6` (violet-800) | `#FFFFFF` | 8.9:1 | AAA |
| `#C084FC` (violet-400) | `#0B0B0B` | 6.5:1 | AAA |

Por eso `--gradiente-boton` termina en `#C026D3` (no en `#EC4899`).

### Focus visible

```css
*:focus-visible {
  outline: 2px solid var(--acento);
  outline-offset: 2px;
  border-radius: 4px;
}
```

Aplicado globalmente. Si un componente necesita custom focus, hay que asegurarse de mantener la visibilidad.

### aria-labels

- El logo del Encabezado tiene `aria-label="fabIA — Inicio"`.
- `LogoFabia.tsx` tiene `aria-label="fabIA"` en el `<svg>`.
- Los botones flotantes (WhatsApp) tienen `aria-label="Hablar por WhatsApp"`.
- Los acordeones tienen `aria-expanded`.

### Selección de texto

```css
::selection {
  background: rgba(168, 85, 247, 0.25);
  color: var(--primario);
}
```

Selección violeta translúcida + texto negro. Coherente con la marca.

## Animaciones — política

- Solo entradas al scroll (`.animar-entrada`), hover suave en cards (`.tarjeta-elevable`), pulse del botón WhatsApp flotante.
- Sin parallax, sin animaciones que distraigan.
- Si en el futuro se agregan animaciones complejas, considerar `prefers-reduced-motion`.

## Layout / breakpoints

Usa los defaults de Tailwind v4:

- `sm:` 640px
- `md:` 768px
- `lg:` 1024px
- `xl:` 1280px

Container max: `max-w-7xl` (Hero, Encabezado), `max-w-6xl` (secciones), `max-w-4xl` (Programa, Planes centrados), `max-w-3xl` (FAQ, CTA final).

## Componente `<NombreFabia />`

Renderiza el wordmark "fabIA" como inline text, con la "IA" en violeta sólido. Hereda tamaño y peso del contexto. Props:

- `variante: "claro" | "oscuro"` (default `"claro"`)
- `className?: string`

**Cuándo usar el componente** (texto visible) vs **"fabIA" plano** (metadata, aria, mensajes WhatsApp): si lo lee un humano en la página → componente. Si lo lee un robot/bot/screen reader → texto plano.
