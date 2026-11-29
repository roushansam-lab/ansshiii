import type { MetadataRoute } from "next";
import { services, site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), "/portfolio", "/contact", "/privacy", "/terms"];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "monthly", priority: p === "" ? 1 : p.startsWith("/services") || p === "/portfolio" || p === "/contact" ? 0.8 : 0.5 }));
}
