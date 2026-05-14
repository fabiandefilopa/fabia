import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const DOMINIO = process.env.NEXT_PUBLIC_FABIA_DOMINIO || "fabia.com.ar";

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#0B0B0B",
};

export const metadata: Metadata = {
  metadataBase: new URL(`https://${DOMINIO}`),
  title: {
    default: "fabIA — Coaching de IA en Argentina",
    template: "%s · fabIA",
  },
  description:
    "Coaching individual en Inteligencia Artificial. Dos programas según el punto de partida del alumno: Esencial (sin experiencia previa) y Pro (usuarios habituales). Modalidad online. Consulta inicial sin cargo.",
  keywords: [
    "coaching IA Argentina",
    "ChatGPT clases Argentina",
    "curso de inteligencia artificial Argentina",
    "aprender IA principiantes",
    "prompt engineering Argentina",
    "agentes IA n8n",
    "automatización con IA",
    "fabIA coaching",
  ],
  authors: [{ name: "fabIA" }],
  creator: "fabIA",
  publisher: "fabIA",
  openGraph: {
    title: "fabIA — Coaching de IA en Argentina",
    description:
      "Coaching individual en Inteligencia Artificial. Dos programas: Esencial (principiantes) y Pro (avanzados). Online, con material aplicado a cada caso.",
    url: `https://${DOMINIO}`,
    siteName: "fabIA",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "fabIA — Coaching de IA en Argentina",
    description:
      "Coaching individual en Inteligencia Artificial. Programas para principiantes y avanzados.",
  },
  alternates: {
    canonical: `https://${DOMINIO}`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "fabIA",
  description:
    "Coaching de Inteligencia Artificial 1-a-1 en argentino. Niveles principiante y avanzado.",
  url: `https://${DOMINIO}`,
  areaServed: { "@type": "Country", name: "Argentina" },
  priceRange: "$$",
  sameAs: [
    process.env.NEXT_PUBLIC_FABIA_INSTAGRAM
      ? `https://www.instagram.com/${process.env.NEXT_PUBLIC_FABIA_INSTAGRAM}`
      : null,
  ].filter(Boolean),
  serviceType: "AI Coaching",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Programas fabIA",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "fabIA Esencial — Coaching de IA para principiantes",
          description:
            "Programa 1-a-1 de 4 sesiones para personas sin conocimientos previos de computación.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "fabIA Pro — Coaching de IA avanzado",
          description:
            "Programa 1-a-1 de 8 sesiones para usuarios de IA que quieren agentes, automatizaciones y workflows profesionales.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body className={`${manrope.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
