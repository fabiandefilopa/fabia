import type { MetadataRoute } from "next";
import { DOMINIO } from "@/lib/contacto";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${DOMINIO}`;
  const lastModified = new Date();

  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/#niveles`, lastModified, priority: 0.9 },
    { url: `${base}/#programa`, lastModified, priority: 0.8 },
    { url: `${base}/#precios`, lastModified, priority: 0.8 },
    { url: `${base}/#faq`, lastModified, priority: 0.5 },
  ];
}
