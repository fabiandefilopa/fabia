# Pendientes y backlog

> Cosas abiertas. Cuando cerrás una, marcala como `[x]` y movela a la sección "Cerrados" con la fecha. Cuando aparezca una nueva, agregala al final.

## Críticos para producción

- [ ] **Número real de WhatsApp**: setear `NEXT_PUBLIC_FABIA_WHATSAPP` en `.env.local` con el número definitivo. Hoy está el placeholder `5491100000000`. Sin esto, ningún CTA funciona en producción.
- [ ] **Dominio**: comprar (sugerido `fabia.com.ar`), configurarlo en Vercel, ajustar `NEXT_PUBLIC_FABIA_DOMINIO` y los DNS.
- [ ] **Email real**: setear `NEXT_PUBLIC_FABIA_EMAIL` (hoy `hola@fabia.com.ar` placeholder). Si no se va a usar, eliminarlo del footer.
- [ ] **Instagram real**: setear `NEXT_PUBLIC_FABIA_INSTAGRAM` (hoy `fabia.coaching` placeholder). Si todavía no existe la cuenta, eliminar del footer.
- [ ] **Foto del coach**: reemplazar el placeholder de la "F" gigante en `SobreFabia.tsx` por foto profesional. Aspect ratio cuadrado, recomendado 800x800px mínimo.

## Contenido pendiente

- [ ] **Testimonios reales**: cuando haya al menos 3-4 alumnos que dieron OK, reactivar la sección. El archivo `Testimonios.tsx` fue eliminado, pero está en el historial de git (sesión 3). Re-crearlo con la estructura limpia y los casos reales.
- [ ] **Plan Empresa**: cuando se sume capacidad para in-company, revertir D-008 — sumar la tercera card en `Planes.tsx`, agregar `MENSAJES.empresa` en `contacto.ts`, restaurar FAQ "¿Atienden empresas?". El grid pasa de 2 a 3 columnas.
- [ ] **Bio definitiva del coach**: la actual en `SobreFabia.tsx` es genérica. Sumar datos concretos: proyectos en los que trabajó, herramientas dominadas con nivel, link a portafolio si lo hay.

## Mejoras potenciales (nice-to-have)

- [ ] Schema.org adicional: agregar `Course` schema por cada programa (Esencial / Pro). Hoy hay solo `ProfessionalService` con `OfferCatalog`. Esto mejora SEO para búsquedas tipo "curso ChatGPT Argentina".
- [ ] **Vercel Analytics**: agregar `@vercel/analytics` para tracking básico de páginas vistas y clicks en CTAs (sin cookies). Si se necesita más detalle, evaluar Plausible.
- [ ] **PWA**: agregar `manifest.json` real (eliminar el placeholder) si se quiere que la web se pueda instalar como app. Beneficio bajo para el caso de uso actual.
- [ ] **OpenGraph image con la foto del coach**: hoy es genérica con el wordmark. Una versión con la foto del coach + datos puede subir CTR en redes.
- [ ] **/privacidad**: página de política de privacidad. Necesaria si en algún momento se agrega analytics con cookies o un formulario que recopile datos.
- [ ] **Página `/gracias`** post-conversión: opcional. Hoy todo el funnel termina en WhatsApp, no se necesita.

## Mantenimiento

- [ ] Revisar `docs/PLAN_WEB_COUCHING_IA.md` — tiene partes desactualizadas (precios, decisiones pendientes ya resueltas). Considerar consolidar el plan con el estado actual o marcar las secciones obsoletas.
- [ ] Actualizar precios cuando cambien (inflación AR). Próxima revisión sugerida: cada 3 meses.
- [ ] Revisar trimestralmente que las herramientas mencionadas en el temario (módulos Pro) sigan vigentes: modelos de IA, n8n, plataformas. La industria cambia rápido.

## Decisiones a tomar

- [ ] **¿Mantener el dominio en .ar (`fabia.com.ar`) o usar `.com` para internacionalizar?** Si se planea atender clientes del exterior (D-008 menciona Factura E), un dominio internacional puede ser más legible.
- [ ] **¿Sumar precio en USD junto a ARS?** Decisión D-008 menciona que hay clientes del exterior, pero hoy los precios solo están en ARS. Evaluar si conviene mostrar ambos.
- [ ] **¿Comunidad post-curso?** En la investigación de mercado se identificó como diferenciador valorado (D-005). Hoy no está incluida. Decidir si se suma como entregable del programa Pro.
- [ ] **¿Mentoría mensual recurrente como upsell?** Mencionada en `ComoFunciona.tsx` ("opcionalmente, mentoría mensual recurrente") pero no está como producto en `Planes.tsx`. Definir precio y formato si se va a ofrecer.

## Cerrados

- [x] **2026-05-13** — Setup inicial del proyecto (configs, layout, hooks, componentes base) → Sesión 2
- [x] **2026-05-13** — 16 componentes de landing construidos → Sesión 2
- [x] **2026-05-13** — SEO: sitemap, robots, opengraph-image, JSON-LD → Sesión 2
- [x] **2026-05-13** — Rewrite total del copy en tono profesional → Sesión 3 (D-005)
- [x] **2026-05-13** — Eliminar testimonios placeholder → Sesión 3 (D-006)
- [x] **2026-05-13** — Ajuste gradiente para legibilidad WCAG → Sesión 3 (D-004)
- [x] **2026-05-13** — Módulo 7 del programa Esencial: control de PC con Claude Desktop → Sesión 4
- [x] **2026-05-13** — Eliminar plan Empresa (no capacitados) → Sesión 4 (D-008)
- [x] **2026-05-13** — Rediseño visual de Planes (Pro destacado) → Sesión 4
- [x] **2026-05-13** — Diferenciar Niveles vs Planes (sin duplicación de bullets) → Sesión 4 (D-007)
- [x] **2026-05-13** — Rebrand "FABIA" → "fabIA" con componente `<NombreFabia />` → Sesión 4 (D-009)
- [x] **2026-05-13** — Documentación de proyecto (CLAUDE.md + docs/) → Sesión 5
- [x] **2026-05-13** — Subir repo a GitHub → Sesión 5
