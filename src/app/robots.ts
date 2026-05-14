import type { MetadataRoute } from "next";
import { DOMINIO } from "@/lib/contacto";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${DOMINIO}/sitemap.xml`,
    host: `https://${DOMINIO}`,
  };
}
