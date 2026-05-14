# Guía de tono y voz — fabIA

> Reglas para cualquier texto que aparezca en la web, en los mensajes pre-armados de WhatsApp, en la metadata, o en la comunicación pública del servicio. Esta guía **no es opcional** y debe respetarse en cualquier sesión futura.

## Principio rector

**Como una página de servicio profesional, no como un curso de Instagram.**

El público real (incluso el Esencial, que es no-técnico) percibe el "chamuyo de coach" como falta de seriedad. El diferencial del servicio es la **formación técnica** del coach (3 años en Ingeniería en Sistemas) — el tono del copy debe ser coherente con eso.

## Tono — sí

- **Profesional, descriptivo, neutro-formal.** Como una consultora seria o un estudio profesional.
- **Frases declarativas, no exhortativas.** "El programa empieza desde la creación de la cuenta" en lugar de "¡Vas a aprender de cero!".
- **Voseo argentino sí**, sin lunfardo: "te enseño", "podés", "lo resolvemos en la consulta".
- **Información concreta**: duración en sesiones y minutos, contenido específico, métodos de pago.
- **Términos técnicos cuando corresponde**: prompt engineering, RAG, MCP, n8n, agentes. El público Pro espera ver esos términos. El público Esencial los lee sin que le hablen como tonto.

## Tono — no

Está **prohibido** este tipo de copy:

### Frases motivacionales / coach de Instagram

- ❌ "La IA no te va a reemplazar. Pero alguien usándola, sí."
- ❌ "No te quedes atrás."
- ❌ "Empezá hoy. Tu primera sesión es gratis."
- ❌ "De 'no entiendo nada' a 'no puedo creer cómo me cambia el día'."
- ❌ "Sistemas + IA aplicada, no humo de YouTube."
- ❌ "Tu primer prompt útil en los primeros 15 minutos."
- ❌ "Te respondo yo, no un bot."

### Promesas grandilocuentes y métricas inventadas

- ❌ "10x tu productividad"
- ❌ "★★★★★ 4.9"
- ❌ "+500 alumnos satisfechos"
- ❌ "Garantía sin preguntas"
- ❌ Testimonios placeholder o fabricados

### Confrontación con competidores

- ❌ "No somos influencers que descubrieron ChatGPT el año pasado"
- ❌ "Otros venden humo, nosotros enseñamos de verdad"
- ❌ "A diferencia de lo que vas a encontrar en YouTube..."

### Emojis y símbolos decorativos

- ❌ ⭐ Más elegido
- ❌ 🚀 / 🌱 / ✨ inline en el texto
- ❌ Estrellitas de rating
- ❌ "📹 Grabamos cada sesión"

(Excepción: iconos vectoriales vía `lucide-react`, que son parte del sistema de UI, no parte del copy.)

### Preguntas estilo redes sociales

- ❌ "¿Te suena alguno de estos?"
- ❌ "¿Nunca abriste ChatGPT?"
- ❌ "¿Estás listo para el cambio?"

(Las preguntas en la sección FAQ sí son válidas — son preguntas reales del público, no clickbait.)

## Ejemplos antes/después

| Antes (rechazado) | Después (correcto) |
|---|---|
| "La IA no te va a reemplazar. Pero alguien usándola, sí." | "Coaching individual en Inteligencia Artificial." |
| "Diagnóstico gratis · Sin compromiso" | "Consulta inicial sin cargo" |
| "Tu primer prompt útil en 15 minutos" | (eliminado) |
| "Sistemas + IA aplicada, no humo de YouTube" | "Formación técnica + práctica aplicada" |
| "¿Te suena alguno de estos?" + lista de dolores | "A quién está dirigido el servicio" + lista de perfiles |
| "Cinco cosas que vas a tener solo con fabIA" | "Modalidad y entregables" |
| "⭐ Más elegido" | "Recomendado" (en pill pequeño, sin emoji) |
| "Te respondo yo, no un bot" | "Respuesta en horario laboral argentino (9:00 a 20:00, GMT-3)" |
| "Empezá hoy. La primera sesión es gratis." | "Consulta inicial sin cargo." |
| "★ 4.9 · +500 alumnos" | (eliminado: no hay métricas reales todavía) |

## Mensajes de WhatsApp pre-armados

Los mensajes que se cargan en el `wa.me?text=` también siguen las mismas reglas. Sobrios, formales, sin signos de exclamación dobles ni emojis.

| Clave | Mensaje |
|---|---|
| `diagnostico` | `Hola. Quisiera agendar la consulta inicial de 20 minutos.` |
| `esencial` | `Hola. Quisiera información sobre el programa fabIA Esencial (principiante): contenido, modalidad y precio.` |
| `pro` | `Hola. Quisiera información sobre el programa fabIA Pro (avanzado): contenido, modalidad y precio.` |
| `exterior` | `Hola. Me encuentro fuera de Argentina y quisiera saber cómo trabajan con clientes del exterior (modalidad y forma de pago).` |
| `generico` | `Hola. Quisiera información sobre el servicio de coaching en Inteligencia Artificial.` |

## Cómo referirse al servicio

- Nombre: **fabIA** (no "FABIA", no "Fabia").
- Cuando aparece en texto visible (titulares, copy), usar el componente `<NombreFabia />` para aplicar la distinción visual del "IA" en violeta sólido.
- En texto plano (metadata, alt, aria-label, mensajes WhatsApp): "fabIA".

## Programas

- **Esencial** (no "para principiantes")
- **Pro** (no "para avanzados", aunque la descripción puede aclararlo)

Cuando se mencionan juntos: "fabIA Esencial" y "fabIA Pro" (con el nombre delante).

## Cómo referirse al instructor / coach

- "El servicio lo brinda un profesional con tres años de estudios en Ingeniería en Sistemas..."
- Evitar primera persona enfática ("Yo te voy a enseñar...") salvo en la bio (donde sí está bien).
- Evitar referencias al "equipo" si todavía es una sola persona (no inventar tamaño).

## Información financiera y legal

- Precios siempre en ARS con cuotas mencionadas explícitamente.
- Facturación: mencionar Factura C (consumidor final) y Factura E (exportación de servicios). **No mencionar Factura A hasta que efectivamente se pueda emitir** (decisión D-008).
- Métodos de pago: Mercado Pago, transferencia bancaria, USDT, Wise/PayPal (exterior).
- No prometer garantías que no se pueden cumplir. La frase actual: "Si después de las primeras dos sesiones del programa contratado considerás que no cumple con lo acordado, se reintegra el monto correspondiente sin cargos administrativos." → es cumplible y queda como está.

## Cuando agregás copy nuevo

Antes de escribir, preguntate:

1. ¿Esto lo escribiría una página de una consultora seria? Si no, no lo escribas.
2. ¿Tengo dato concreto para afirmar esto? Si no, no lo afirmes (especialmente métricas).
3. ¿Estoy prometiendo una transformación personal? Si sí, reformulalo como descripción del servicio.
4. ¿Estoy hablando del coach o del servicio? Habla del servicio.
5. ¿Suena a copy de Instagram/YouTube? Reformulalo.

## Lo que sí está permitido

- **Especificidad técnica**: nombrar herramientas reales (ChatGPT, Claude, Gemini, Copilot, n8n, Cursor, Claude Code), conceptos (RAG, MCP, agentes, prompt engineering) con normalidad. El público que no los conoce no se siente excluido — al contrario, percibe que el contenido es serio.
- **Contexto argentino concreto**: AFIP, Mercado Libre, Mercado Pago, ChatGPT Plus en pesos, monotributo. Esto NO es "patriotismo de copy"; es relevancia geográfica.
- **Bullets con verbos en infinitivo**: "Sesiones individuales de 90 minutos", "Acceso a actualizaciones mensuales".
- **Resaltar palabras clave con `<strong>`** en cuerpos de párrafo cuando la jerarquía lo necesita. Sin abusar.
