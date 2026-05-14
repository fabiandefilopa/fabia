// Helpers centralizados para todas las vías de contacto.
// El sitio no tiene backend: 100% del contacto se cierra en WhatsApp.

export const NUMERO_WHATSAPP =
  process.env.NEXT_PUBLIC_FABIA_WHATSAPP || "5491100000000";

export const EMAIL = process.env.NEXT_PUBLIC_FABIA_EMAIL || "hola@fabia.com.ar";

export const INSTAGRAM_USUARIO =
  process.env.NEXT_PUBLIC_FABIA_INSTAGRAM || "fabia.coaching";

export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USUARIO}`;

export const DOMINIO =
  process.env.NEXT_PUBLIC_FABIA_DOMINIO || "fabia.com.ar";

/** Construye un enlace wa.me con un mensaje pre-armado URL-encoded. */
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

/** Mensajes pre-armados por contexto de CTA. */
export const MENSAJES = {
  diagnostico:
    "Hola. Quisiera agendar la consulta inicial de 20 minutos.",
  esencial:
    "Hola. Quisiera información sobre el programa fabIA Esencial (principiante): contenido, modalidad y precio.",
  pro: "Hola. Quisiera información sobre el programa fabIA Pro (avanzado): contenido, modalidad y precio.",
  exterior:
    "Hola. Me encuentro fuera de Argentina y quisiera saber cómo trabajan con clientes del exterior (modalidad y forma de pago).",
  generico:
    "Hola. Quisiera información sobre el servicio de coaching en Inteligencia Artificial.",
} as const;

export type ClaveMensaje = keyof typeof MENSAJES;

/** Devuelve el enlace de WhatsApp para un mensaje pre-definido por clave. */
export function enlaceWhatsAppPor(clave: ClaveMensaje): string {
  return enlaceWhatsApp(MENSAJES[clave]);
}
