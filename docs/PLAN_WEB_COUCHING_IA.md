# PLAN 2 — Web de Coaching de IA "FABIA" (Argentina 2026)

> **Objetivo**: definir la propuesta de servicio, el contenido y la estructura de la web pública de FABIA — un servicio profesional de **coaching de Inteligencia Artificial** para el público argentino, con dos niveles diferenciados: **Principiante** (sin conocimientos de sistemas) y **Avanzado** (ya conoce IA y quiere exprimirla al máximo).
>
> Toda la captación se cierra por **WhatsApp**. La web es un funnel single-page (SPA estática) construida sobre la base técnica del `PLAN_EXTRACCION_NEXO.md`.
>
> Investigación base: currículos de DeepLearning.AI ("AI for Everyone"), academIArtificial, Aprender21, Tec de Monterrey, IA University Argentina, Coderhouse, benchmarks Superprof Argentina y mejores prácticas de landing 2026 (HubSpot, Leadpages, Embeddable, Toimi).

---

## 1. Propuesta de valor de FABIA

### 1.1 Posicionamiento de una línea

> **"Aprendé a usar la IA en argentino, sin tecnicismos, aplicada a tu vida y a tu trabajo real."**

### 1.2 Promesa diferencial (vs competencia)

| Competidor típico | FABIA |
|---|---|
| Cursos grabados, sin contacto humano | **1-a-1 en vivo, soporte WhatsApp continuo** |
| Genéricos, mismo contenido para todos | **Plan personalizado al caso real del alumno** |
| En español neutro / España | **Argentino (voseo, ejemplos locales)** |
| Solo principiante O solo avanzado | **Dos niveles claramente diferenciados** |
| Teoría primero | **Hands-on desde el minuto 1** |
| Precio en USD / pago único | **ARS con cuotas sin interés Mercado Pago** |

### 1.3 Público objetivo

**Nivel Principiante — "FABIA Esencial"**
- Adultos de 35-70 años (incluye mayores).
- Sin conocimientos de sistemas / computación más allá de WhatsApp y email.
- Profesionales independientes (contadores, abogados, médicos), comerciantes, oficinistas, emprendedores, jubilados activos.
- Escucharon de ChatGPT pero no lo usan o lo usan mal.
- Sienten miedo, vergüenza o que "ya es tarde".

**Nivel Avanzado — "FABIA Pro"**
- Profesionales digitales: marketers, programadores, freelancers, agencias.
- Emprendedores con negocio digital o PyME ya en marcha.
- Usan ChatGPT/Claude/Gemini hace tiempo.
- Quieren pasar a automatizaciones, agentes, integraciones, prompt engineering profesional.

---

## 2. Identidad visual y marca

### 2.1 Paleta de colores (extraída del logo FABIA)

La paleta se deriva **directamente del logo**: "fab" en negro profundo + "IA" en gradiente violeta → fucsia → rosa. Esta es la paleta definitiva del sistema:

```
/* Marca */
--primario:           #0B0B0B   /* negro 'fab' del logo */
--violeta:            #6D28D9   /* inicio del gradiente IA (violet-700) */
--magenta:            #C026D3   /* medio del gradiente (fuchsia-600) */
--rosa:               #EC4899   /* fin del gradiente (pink-500) */
--acento:             #A855F7   /* violet-500 — color "acento" principal para botones, badges, focus */
--acento-dark:        #6D28D9   /* hover/active de --acento */

/* Neutrales */
--fondo:              #FFFFFF
--fondo-alt:          #F5F5F5
--fondo-oscuro:       #0B0B0B   /* para secciones invertidas (CTA final, footer) */
--texto:              #0B0B0B
--texto-secundario:   #4B5563
--texto-tenue:        #9CA3AF
--borde:              #E5E7EB
--borde-fuerte:       #D1D5DB

/* Estado */
--exito:              #10B981
--error:              #EF4444
--info:               #6D28D9   /* alineado con --violeta */

/* GRADIENTE MAESTRO (replica el gradiente del logo) */
/* Uso: texto destacado, botones primarios, decoraciones, badges */
--gradiente-fabia:    linear-gradient(90deg, #6D28D9 0%, #C026D3 50%, #EC4899 100%);
--gradiente-fabia-135: linear-gradient(135deg, #6D28D9 0%, #C026D3 50%, #EC4899 100%);

/* Sombras con tinte de marca */
--sombra-acento:      0 4px 20px rgba(168, 85, 247, 0.30);
--sombra-rosa:        0 4px 20px rgba(236, 72, 153, 0.25);
```

**Reglas de uso del gradiente** (para mantener coherencia visual con el logo y no abusar):
- El gradiente del logo **solo** se aplica en: (a) el wordmark IA del logo, (b) palabras clave del Hero/CTAs grandes con `.texto-degradado-acento`, (c) el botón primario con relleno gradiente, (d) badges destacados puntuales.
- El **color sólido** principal de la marca para íconos, links activos, líneas y bordes destacados es `--acento` (`#A855F7`), que es el "punto medio luminoso" del gradiente.
- **Nunca** aplicar el gradiente como fondo de secciones enteras (cansa la vista). Para fondos coloridos se usan los `radial-gradient` decorativos del Hero ya heredados de Nexo, adaptados a violeta/rosa.

**Modo oscuro**: la sección CTA final y el footer usan `--fondo-oscuro` (`#0B0B0B`) con texto `--fondo` y un acento del gradiente en una línea decorativa horizontal — replica exactamente el patrón de Nexo.

### 2.2 Tipografía

- **Manrope** (la misma que Nexo) — moderna, geométrica, legible, gratuita en Google Fonts. Funciona perfecto para coaching/tech.
- Pesos: 400, 500, 600, 700, 800.
- Sin tipografía secundaria. Toda la web es Manrope.

### 2.3 Tono de marca

- **Voseo argentino** ("vos sabés", "empezá", "hablemos").
- **Claro y directo**, sin lunfardo cerrado ni insultos cariñosos.
- **Cálido para Principiante** ("no te preocupes, vamos a tu ritmo").
- **Técnico y ágil para Avanzado** ("agentes con MCP, RAG y n8n — sin curva").
- Frases cortas. Bullets concretos. Verbos en imperativo.

### 2.4 Logo FABIA (placeholder)

- Wordmark "FABIA" + isotipo simple. Recomendación: un símbolo que evoque IA sin ser cliché (evitar cerebros, robots, circuitos). Posibles direcciones:
  - Letra "F" formada por dos líneas que se conectan (concepto: red neuronal simple).
  - Spark / chispa estilizada.
  - Gradiente violeta→cyan aplicado al wordmark.
- SVG inline (mismo patrón que `LogoHorizontal.tsx` de Nexo).
- Pendiente: que vos confirmes si tenés ya un logo o lo diseñamos en el proceso.

---

## 3. Mensajes y copy maestro

### 3.1 Headline principal del Hero (3 opciones)

1. **"Dejá de quedarte afuera de la IA. Aprendé en argentino, a tu ritmo."**
2. **"La IA no te va a reemplazar. Pero alguien usándola, sí. Empezá hoy."**
3. **"Coaching de IA personalizado. De 'no entiendo nada' a 'no puedo creer cómo me cambia el día'."**

> Recomendación: opción **2** (es la frase casi viral del nicho, alta resonancia). Opción 1 si querés enfocar más en el dolor argentino del "quedarse afuera".

### 3.2 Sub-headline

> "Coaching 1-a-1 en vivo (Zoom/Meet) para principiantes que no saben por dónde empezar y profesionales que quieren exprimir la IA al máximo. Sesión diagnóstico gratis por WhatsApp."

### 3.3 Bullets de problemas (sección Problema — 4 cards)

1. **"Probaste ChatGPT y no le sacaste el jugo."** — Lo usás como Google, no como un asistente real.
2. **"Tu competencia ya usa IA y vos no."** — Cada semana te alejás más del que sí está aprendiendo.
3. **"Te perdés entre cursos largos que nunca terminás."** — Necesitás guía, no más PDFs.
4. **"Sentís que es 'para gente joven que sabe de computación'."** — No lo es. Lo armamos para vos.

### 3.4 Pilares de la solución (sección Solución — 5 cards)

1. **Personalizado** — Plan armado a tu caso (no curso enlatado).
2. **1-a-1 en vivo** — Zoom/Meet o presencial CABA. Te respondo en pantalla.
3. **En argentino** — Sin tecnicismos en español neutro. Ejemplos locales.
4. **Hands-on** — Tu primer prompt útil en los primeros 15 minutos.
5. **Soporte WhatsApp** — Entre sesiones, te respondo dudas por chat.

### 3.5 Mensajes diferenciados por nivel

**Para Principiante** (card "FABIA Esencial"):
> *"¿Te suena ChatGPT pero nunca lo abriste? ¿Lo abriste y te frustró? ¿Te explican mal o muy técnico? Esto es para vos. En 4 sesiones vas a estar redactando emails, resolviendo trámites, planificando viajes y atendiendo clientes con IA. **Sin saber nada de computación.**"*

**Para Avanzado** (card "FABIA Pro"):
> *"¿Ya usás IA pero seguís copiando y pegando entre ChatGPT y tu Excel? Pasá a otro nivel: agentes propios, automatizaciones con n8n, RAG con tus datos, MCP, prompt chains, custom GPTs y workflows que trabajan por vos. En 8 sesiones tenés tu primer agente autónomo funcionando."*

---

## 4. Estructura de la web (single page, scroll vertical)

Orden de secciones de arriba hacia abajo:

| # | Sección | Componente | Notas |
|---|---|---|---|
| 1 | Header | `Encabezado.tsx` | Logo FABIA + nav (Niveles, Programa, Precios, FAQ) + CTA WhatsApp |
| 2 | Hero | `Hero.tsx` | Headline + sub + 2 CTAs + visual (mockup de chat IA) |
| 3 | Problema | `Problema.tsx` | 4 cards con dolores |
| 4 | Solución | `Solucion.tsx` | 5 pilares de FABIA |
| 5 | Niveles | `Niveles.tsx` | 2 cards grandes lado a lado: Esencial / Pro |
| 6 | Cómo funciona | `ComoFunciona.tsx` | 4 pasos (Diagnóstico → Plan → Sesiones → Continuidad) |
| 7 | Programa | `Programa.tsx` | Tabs Esencial/Pro + acordeón de módulos |
| 8 | Sobre FABIA | `SobreFabia.tsx` | Foto/bio del coach + credenciales |
| 9 | Testimonios | `Testimonios.tsx` | 4-6 cards con casos reales |
| 10 | Precios | `Planes.tsx` | 3 paquetes: Esencial / Pro / Empresa |
| 11 | FAQ | `PreguntasFrecuentes.tsx` | 10 preguntas |
| 12 | CTA final | `CTAFinal.tsx` | "Empezá hoy. Diagnóstico gratis." + WhatsApp |
| 13 | Footer | `PieDePagina.tsx` | Contacto, redes, datos fiscales |
| Flotante | `BotonWhatsAppFlotante.tsx` | Esquina inferior derecha, siempre visible |
| Flotante mobile | `BotonCTAMovil.tsx` | Bottom bar al scroll > 500px |

### 4.1 Hero — desglose visual

- **Lado izquierdo (texto)**:
  - Badge: `● Coaching de IA en argentino`
  - H1 con segmento en degradado: "La IA no te va a reemplazar. **Pero alguien usándola, sí.**"
  - Sub: "Coaching 1-a-1 personalizado. Principiante o avanzado — armamos el plan para vos. Diagnóstico gratis."
  - CTA primario: `Quiero mi diagnóstico gratis` → WhatsApp con mensaje pre-armado.
  - CTA secundario: `Ver los dos niveles` → scroll a `#niveles`.
  - Trust row: "★★★★★ 4.9 · +XXX alumnos · Atendido en menos de 1 hora por WhatsApp".

- **Lado derecho (visual)**:
  - Mockup compuesto: chat tipo ChatGPT con un prompt real arriba + ventana de "Agente FABIA" con automatización abajo. Inspiración: mockups browser+phone de Nexo, pero adaptados al contexto IA.
  - Decoraciones de fondo: gradientes radiales violeta + cyan (las mismas clases `.fondo-hero-decoracion::before/::after` de Nexo con colores nuevos).

### 4.2 Niveles — sección clave (reutiliza el patrón de Plantillas de Nexo)

Dos cards grandes lado a lado (en mobile, apiladas):

#### Card A — **FABIA Esencial** (Principiante)
- Badge: `Para empezar de cero`
- Ícono: 🌱 (o lucide `Sprout`)
- Headline: "Pasá de 'no entiendo nada' a usar IA todos los días."
- Bullets:
  - Sin conocimientos previos.
  - 4 sesiones de 60-75 min.
  - 1-a-1 en vivo (Zoom o presencial CABA).
  - Soporte WhatsApp entre clases.
  - Material y prompts listos para usar.
- Precio: `Desde $XXX.XXX ARS · 3 cuotas sin interés`
- CTA: `Quiero el plan Esencial` → WhatsApp con mensaje específico.

#### Card B — **FABIA Pro** (Avanzado)
- Badge: `Para profesionales que ya usan IA`
- Ícono: 🚀 (o lucide `Rocket`)
- Headline: "De usuario de IA a operador profesional."
- Bullets:
  - Agentes, RAG, MCP, n8n, custom GPTs.
  - 8 sesiones de 90 min.
  - 1-a-1 con proyecto final aplicado.
  - Soporte WhatsApp + revisiones async.
  - Plantillas de workflows + repos de ejemplo.
- Precio: `Desde $XXX.XXX ARS · 6 cuotas sin interés`
- CTA: `Quiero el plan Pro` → WhatsApp.

### 4.3 Programa — temarios completos (acordeones)

#### FABIA Esencial — Programa Principiante (4-6 sesiones / 8-12 hs)

1. **Bienvenida a la IA sin miedo** — Qué es la IA, mitos, mostrar que "no se rompe nada".
2. **Tu cuenta y la primera conversación** — Crear cuenta ChatGPT, recorrer la interfaz, primer prompt real.
3. **Hablarle bien a la IA** — Fórmula simple Rol + Tarea + Contexto + Formato. Ejercicios.
4. **IA para tu vida cotidiana** — Trámites, mails difíciles, contratos, viajes, comidas, ayuda escolar.
5. **IA para tu trabajo o negocio** — Adaptado al perfil del alumno (comerciante, oficinista, profesional, emprendedor).
6. **Más allá del texto** — Voz, fotos, archivos, generación de imágenes. ChatGPT por WhatsApp.
7. **Otras IAs útiles** — Gemini, Claude, Copilot (sin tecnicismos).
8. **Seguridad, ética y hábito** — Alucinaciones, qué no compartir, plan personal de uso.

#### FABIA Pro — Programa Avanzado (8-10 sesiones / 16-24 hs)

1. **Mapa del ecosistema 2026** — GPT-5, Claude 4.7, Gemini, modelos open-source. Cuándo usar cuál.
2. **Prompt engineering profesional** — Chain-of-thought, few-shot, ReAct, system prompts, prompt chaining, evaluación.
3. **Custom GPTs, Claude Projects y Gemini Gems** — Construir asistentes con conocimiento propio y acciones.
4. **RAG aplicado** — Bases vectoriales, embeddings, bot con datos internos.
5. **Automatización con n8n** — Workflows IA + WhatsApp + Gmail + Sheets + CRM.
6. **Agentes de IA** — Anatomía, planning, tools, memoria. OpenAI Agents SDK, Claude Agent SDK, MCP, multi-agentes.
7. **APIs y "vibe coding"** — Llamar a OpenAI/Anthropic/Google. Cursor / Claude Code / Windsurf.
8. **Workflows de productividad pro** — Sistema personal con IA + Notion + calendario + email + research.
9. **Casos por vertical** (a medida) — Marketing/ventas, atención al cliente, profesionales, e-commerce, educación.
10. **Estrategia, ética y futuro** — Stack, ROI, compliance (AI Act), mantenerse actualizado.

> Implementación técnica: usar el mismo patrón del `PreguntasFrecuentes.tsx` de Nexo — estado `moduloAbierto: number | null`, animación CSS grid-rows, chevron rotando.

### 4.4 Cómo funciona — 4 pasos

1. **Diagnóstico gratis (20 min)** — Hablamos por WhatsApp o Meet. Te conozco, vos me contás qué necesitás.
2. **Plan personalizado** — Te armo el camino según tu nivel, tus objetivos y tu agenda.
3. **Sesiones 1-a-1 en vivo** — Zoom o presencial CABA. Te grabo cada clase para que la revises.
4. **Soporte continuo** — Entre clases, te respondo dudas por WhatsApp. Después del programa, opción mentoría mensual.

### 4.5 Sobre FABIA — "Sistemas + IA aplicada, no humo de YouTube"

**Frase maestra del coach** (basada en investigación de mercado argentino 2026 — atacar el red flag #1 del público: "gurús sin background"):

> *FABIA no nació en un seminario motivacional. Nació de 3 años de Carrera de Sistemas + años construyendo agentes que hoy trabajan en empresas reales. Por eso enseñamos IA como lo que es: una herramienta poderosa que se entiende, se aplica y se domina — no un truco de magia que vendés en Instagram.*

- Foto profesional del coach.
- Bio en 80-120 palabras destacando: **3 años de Carrera de Sistemas** + experiencia práctica con proyectos reales de IA + por qué FABIA.
- Bullets de credenciales: años estudiando Sistemas, herramientas que domina (GPT-5, Claude 4.7, Gemini, n8n, MCP, RAG, APIs), proyectos/clientes.
- CTA suave: "Hablemos. Diagnóstico gratis."

### 4.6 Testimonios

Mix de 4-6 cards:
- 2 de Principiantes: foto + nombre + edad + ocupación + cita ("Marta, 58, contadora: 'Pensé que era para mi nieto. Hoy resuelvo mails en 5 minutos.'") + métrica si hay (horas ahorradas).
- 2 de Avanzados: ("Sebastián, agencia digital: 'Monté 4 agentes con n8n y triplicamos la capacidad sin contratar.'")
- 1-2 capturas de WhatsApp reales (formato muy argentino, alta credibilidad).

### 4.7 Precios (3 paquetes)

| | **FABIA Esencial** | **FABIA Pro** ⭐ | **FABIA Empresa** |
|---|---|---|---|
| Para quién | Principiantes | Avanzados | PyMEs y equipos |
| Sesiones | 4 × 60-75 min | 8 × 90 min | A medida (4-16 hs) |
| Formato | 1-a-1 (Meet/presencial) | 1-a-1 + revisiones async | Workshop in-company / online |
| Duración | 4 semanas | 8-10 semanas | A definir |
| Soporte WhatsApp | ✅ Durante el programa | ✅ Durante el programa | ✅ Durante el programa |
| Material | Prompts y plantillas | + repos y workflows n8n | + documentación a medida |
| Diagnóstico gratis | ✅ | ✅ | ✅ |
| Precio | **$XXX.XXX ARS** | **$XXX.XXX ARS** | **Consultar** |
| Cuotas | 3 sin interés MP | 6 sin interés MP | A acordar |
| CTA | Hablar por WhatsApp | Hablar por WhatsApp | Pedir presupuesto |

> 🟡 **Decisión a confirmar**: ¿mostrar precios concretos o "consultar por WhatsApp"? Recomendación: **mostrar precios** en Esencial y Pro (genera confianza y filtra leads no aptos), **"consultar"** en Empresa (porque varía mucho).

**Pricing recomendado (basado en benchmarks Argentina 2026)**:
- Esencial: **$150.000 ARS** (3 cuotas sin interés de $50.000)
- Pro: **$400.000 ARS** (6 cuotas sin interés de $66.667)
- Empresa: desde **USD 600** (workshop 4hs) hasta **USD 2.700** (programa completo).

Pasarelas de pago: **Mercado Pago** (estándar), transferencia (con 10% descuento opcional), **USDT** (para internacionales / dolarizados).

> 🟡 **Decisión a confirmar**: pricing definitivo. Esto es un punto de partida apoyado en datos (Superprof ~$25k/h Argentina 2026, ChatGPT Plus ~$20k ARS/mes como ancla mental, IA University y Coderhouse en USD 150/mes).

### 4.8 FAQ (10 preguntas obligadas)

1. **¿Necesito saber algo de computación para empezar?** No. Si manejás WhatsApp, ya tenés lo básico.
2. **¿Las clases son grabadas o en vivo?** En vivo, 1-a-1, y te las grabo para que las revises.
3. **¿Cuánto duran los programas?** Esencial: 4 semanas. Pro: 8-10 semanas. Adaptables a tu agenda.
4. **¿Puedo pagar en cuotas?** Sí. Hasta 3 cuotas sin interés en Esencial y 6 en Pro vía Mercado Pago.
5. **¿Hacen factura?** Sí. Factura C (monotributo) o E (clientes del exterior). Para empresas, evaluamos Factura A.
6. **¿Sirve si tengo más de 60 años?** Totalmente. Adapto el ritmo y los ejemplos. Tengo alumnos de 70+.
7. **¿Qué pasa si no me sirve?** La primera sesión es de diagnóstico y gratis. Si después de la primera clase paga no aprendiste algo aplicable, te devuelvo el dinero.
8. **¿Atienden empresas / equipos?** Sí. FABIA Empresa: workshops y programas in-company a medida.
9. **¿En qué se diferencian de un curso de Coderhouse o Udemy?** En esos vas vos solo. Acá te acompaño cada paso, te respondo dudas, y todo se aplica a TU caso real.
10. **¿Trabajan con clientes fuera de Argentina?** Sí, todas las sesiones son online. Cobro en USD a clientes del exterior.

### 4.9 CTA final

Sección a página completa con fondo oscuro (`--primario` + gradiente decorativo):
- Headline grande: "Empezá hoy. La primera sesión es gratis."
- Sub: "Hablemos 20 minutos por WhatsApp o Meet. Sin compromiso, sin venta agresiva."
- Botón gigante: `Quiero mi diagnóstico gratis` → WhatsApp.
- Microcopy abajo: "Te respondo en menos de 1 hora en horario laboral argentino."

### 4.10 Footer

- Logo FABIA + tagline.
- Columna 1: Nav (Niveles, Programa, Precios, FAQ).
- Columna 2: Contacto (WhatsApp link, email, Instagram, LinkedIn).
- Columna 3: Datos legales (Razón social / monotributo, CUIT, ciudad, política de privacidad).
- Copyright + año dinámico.

---

## 5. Integración WhatsApp (detalle)

### 5.1 Variable de entorno

```env
NEXT_PUBLIC_FABIA_WHATSAPP=549XXXXXXXXXX
```

### 5.2 Helper en `src/lib/contacto.ts`

```ts
export const NUMERO_WHATSAPP_FABIA = process.env.NEXT_PUBLIC_FABIA_WHATSAPP!;

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${NUMERO_WHATSAPP_FABIA}?text=${encodeURIComponent(mensaje)}`;
}
```

### 5.3 Mensajes pre-armados por contexto

```ts
export const MENSAJES_WHATSAPP = {
  diagnostico: "Hola FABIA! Vi tu web y quiero agendar mi diagnóstico gratis.",
  esencial:    "Hola FABIA! Me interesa el plan *FABIA Esencial* (principiante). Quiero más info y precios.",
  pro:         "Hola FABIA! Me interesa el plan *FABIA Pro* (avanzado). Quiero más info y precios.",
  empresa:     "Hola FABIA! Soy de una empresa/equipo y quiero información sobre FABIA Empresa.",
  exterior:    "Hola FABIA! Estoy fuera de Argentina y me interesa el coaching. ¿Cómo trabajan con clientes del exterior?",
  generico:    "Hola FABIA! Quiero más info sobre el coaching de IA.",
};
```

Cada CTA importa el mensaje correcto. Esto **mejora conversión** porque la conversación arranca con contexto y reduce fricción.

### 5.4 Botón flotante de WhatsApp

- Componente `BotonWhatsAppFlotante.tsx` visible en todas las resoluciones (esquina inferior derecha, `bottom: 24px; right: 24px`).
- En mobile, coexiste con `BotonCTAMovil` (uno encima del otro o se intercambian según scroll).
- Animación `pulse` cada 10 segundos para llamar la atención.

---

## 6. SEO y compartibilidad

### 6.1 Metadata

```ts
metadata: {
  metadataBase: new URL("https://fabia.com.ar"),  // dominio a confirmar
  title: { default: "FABIA — Coaching de IA en Argentina", template: "%s · FABIA" },
  description: "Coaching de Inteligencia Artificial 1-a-1 en argentino. Niveles principiante y avanzado. Sesión diagnóstico gratis por WhatsApp.",
  keywords: ["coaching IA Argentina", "ChatGPT clases Argentina", "aprender IA", "prompt engineering Argentina", "n8n agentes", "IA para principiantes"],
  openGraph: {
    title: "FABIA — Coaching de IA en Argentina",
    description: "...",
    url: "https://fabia.com.ar",
    siteName: "FABIA",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://fabia.com.ar" },
}
```

### 6.2 Schema.org (JSON-LD) en `layout.tsx`

```ts
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "FABIA",
  "description": "Coaching de Inteligencia Artificial en Argentina",
  "areaServed": "AR",
  "priceRange": "$$",
  "telephone": "+54 9 XX XXXX XXXX",
  "sameAs": [
    "https://www.instagram.com/fabia.coaching",
    "https://www.linkedin.com/in/..."
  ]
}
```

Más un `Course` schema por cada paquete (Esencial / Pro) — boost de SEO para búsquedas tipo "curso ChatGPT Argentina".

### 6.3 Sitemap, robots y OG image dinámica

- `src/app/sitemap.ts` con la home y anchors.
- `src/app/robots.ts` con `allow: '/'`.
- `src/app/opengraph-image.tsx` que genera la imagen de preview (Next.js image generation con la frase del Hero + degradado).

### 6.4 Performance y Core Web Vitals

- Imágenes con `next/image` (lazy loading automático).
- Manrope con `display: swap`.
- Code splitting automático por componente.
- Objetivo: LCP < 2.0s, INP < 200ms, CLS < 0.1 (verificable con PageSpeed Insights post-deploy).

---

## 7. Aspectos legales y operativos (Argentina)

### 7.1 Facturación

- **Monotributo** como punto de partida (categoría a definir según facturación esperada — recomendación: arrancar en C/D, escalar).
- Factura electrónica vía ARCA (ex AFIP) — uso del **Facturador Simplificado** o un servicio tipo TusFacturas / Contabilium.
- **Factura E** habilitada para cobrar al exterior (clave si hay clientes USD).
- Para clientes corporativos grandes que pidan **Factura A**: evaluar paso a Responsable Inscripto en el futuro.
- Recomendación: **contador desde el día 1** — costo bajo, evita problemas.

### 7.2 Medios de pago

- **Mercado Pago** (cuotas sin interés con tarjeta argentina — diferencial clave).
- **Transferencia bancaria** (CBU/Alias) con 10% de descuento opcional.
- **USDT** (Binance Pay / wallet) para clientes dolarizados o del exterior.
- **PayPal / Wise / Stripe** para clientes del exterior con tarjeta.
- Todo se gestiona después del diagnóstico, vía WhatsApp — la web no tiene checkout.

### 7.3 Política de privacidad mínima

- Página `/privacidad` simple (la única ruta secundaria) con: datos que se recopilan (ninguno automático, solo lo que el alumno comparte por WhatsApp), uso, derechos.
- Banner de cookies **NO necesario** si no se usa analytics con cookies persistentes. Si se suma GA4, sí.

### 7.4 Analytics

- **Vercel Analytics** (gratis, sin cookies) para tracking básico de visitas.
- Opcional: **Plausible** o **GA4** para tracking más detallado de conversión a clicks WhatsApp.
- Evento clave a trackear: clicks en cualquier CTA WhatsApp (proxy de "leads generados").

---

## 8. Roadmap de implementación

### Fase 1 — Setup técnico (día 1-2)
- [ ] Inicializar proyecto en `c:\Users\marti\OneDrive\Escritorio\FABIA WEB` siguiendo `PLAN_EXTRACCION_NEXO.md`.
- [ ] `npm install`.
- [ ] Copiar `globals.css` y ajustar paleta (decisión §2.1).
- [ ] Copiar `layout.tsx` con metadata FABIA.
- [ ] Verificar build local funcionando.

### Fase 2 — Componentes base (día 2-4)
- [ ] Copiar y adaptar los 13 componentes de Nexo con los textos de FABIA.
- [ ] Construir los componentes nuevos: `Niveles`, `Programa`, `SobreFabia`, `Testimonios`, `CTAFinal`, `BotonWhatsAppFlotante`.
- [ ] Wirear el helper `enlaceWhatsApp` en todos los CTAs.

### Fase 3 — Contenido y assets (día 4-6)
- [ ] Logo definitivo de FABIA en SVG.
- [ ] Favicons + manifest.
- [ ] Foto del coach (si aplica) + diseñar 1-2 mockups del hero.
- [ ] Copy definitivo de cada sección (revisar tono argentino).
- [ ] Testimonios reales (si los hay) o textos placeholder honestos.

### Fase 4 — SEO y polish (día 6-7)
- [ ] Sitemap, robots, OG image dinámica.
- [ ] JSON-LD schema.
- [ ] Probar en mobile real (iPhone + Android).
- [ ] Lighthouse audit (objetivo 95+ en todas las métricas).

### Fase 5 — Deploy (día 7)
- [ ] Comprar dominio (sugerencia: `fabia.com.ar` o `fabia.ar`).
- [ ] Configurar Vercel con el dominio.
- [ ] DNS + HTTPS.
- [ ] Smoke test final.
- [ ] Configurar Vercel Analytics.

### Fase 6 — Post-launch (semanas 1-4)
- [ ] Monitorear clicks WhatsApp y métricas.
- [ ] Iterar copy según feedback de leads.
- [ ] Sumar testimonios reales a medida que llegan.
- [ ] Considerar agregar blog SEO (artículos sobre IA en argentino) en fase 2 del proyecto.

---

## 9. Decisiones pendientes que requieren tu input

Marcadas en el documento con 🟡. Las junto acá para que las confirmes en una sola pasada:

1. **Paleta de colores** (§2.1): ¿violeta-cyan (recomendado, diferencia de Nexo) o azul-morado idéntico a Nexo?
2. **Logo FABIA**: ¿ya tenés uno o lo diseñamos en el proceso?
3. **Número de WhatsApp**: para hardcodear en `.env`.
4. **Mostrar precios en la web** (§4.7): ¿precios concretos en Esencial/Pro o "consultar por WhatsApp"?
5. **Pricing definitivo** (§4.7): los números propuestos están en rangos de mercado, pero requieren tu confirmación final.
6. **Foto y bio del coach** (§4.5): ¿quién es FABIA — vos, un equipo, marca personal?
7. **Dominio**: `fabia.com.ar`? `fabia.ar`? Otro?
8. **Modalidad de las sesiones**: ¿solo online (Zoom/Meet)? ¿También presencial en CABA o GBA? Esto afecta el copy.
9. **Testimonios iniciales**: ¿tenés alumnos reales para citar o vamos con textos genéricos al inicio?

> No bloqueo en estas. Salvo que me digas lo contrario, avanzo con las opciones recomendadas en el documento y vos confirmás/ajustás cuando arrancamos a programar.

---

## 10. Resumen ejecutivo

- **FABIA** es un servicio de coaching de IA 1-a-1 para argentinos, con dos niveles claros: **Esencial** (principiantes sin idea de PC) y **Pro** (usuarios avanzados que quieren agentes/automatización).
- **Funnel único**: web pública → WhatsApp con mensaje pre-armado → diagnóstico gratis → cierre de paquete.
- **Diferenciales**: argentinidad, dualidad de niveles, hands-on inmediato, soporte WhatsApp continuo.
- **Stack**: Next.js 16 + React 19 + Tailwind v4 + Manrope + lucide-react (heredado de Nexo).
- **Estructura web**: 13 secciones + 2 flotantes, single page, 100% estática (sin backend).
- **Pricing**: Esencial ~$150k ARS, Pro ~$400k ARS, Empresa USD 600-2.700. Mercado Pago con cuotas sin interés.
- **SEO**: metadata + JSON-LD + sitemap + OG image — objetivo posicionar "coaching IA Argentina" y "ChatGPT clases Argentina".
- **Tiempo estimado a deploy**: 5-7 días de desarrollo sostenido, partiendo de la base de Nexo.
