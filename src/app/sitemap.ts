import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const baseUrl = site.url;

const paths = [
  { path: "", priority: 1 },
  { path: "/impresion", priority: 0.9 },
  { path: "/encuadernacion", priority: 0.9 },
  { path: "/papeleria", priority: 0.8 },
  { path: "/tesis", priority: 0.8 },
  { path: "/contacto", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap(({ path, priority }) =>
    (["es", "en"] as const).map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          es: `${baseUrl}/es${path}`,
          en: `${baseUrl}/en${path}`,
        },
      },
    })),
  );
}
