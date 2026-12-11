import type { Metadata } from "next";
import { getDictionary, type Locale } from "./i18n";
import type { Dictionary } from "./dictionaries/es";
import { site } from "./site";

type PageKey = keyof Dictionary["meta"];

const pagePaths: Record<PageKey, string> = {
  home: "",
  print: "/impresion",
  binding: "/encuadernacion",
  stationery: "/papeleria",
  thesis: "/tesis",
  contact: "/contacto",
};

export function pageMetadata(lang: string, page: PageKey): Metadata {
  const dict = getDictionary(lang);
  const meta = dict.meta[page];
  const path = pagePaths[page];
  const locale = lang as Locale;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `${site.url}/${lang}${path}`,
      languages: {
        es: `${site.url}/es${path}`,
        en: `${site.url}/en${path}`,
        "x-default": `${site.url}/es${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Copinstant",
      locale: locale === "es" ? "es_ES" : "en_GB",
      title: meta.title,
      description: meta.description,
      url: `${site.url}/${lang}${path}`,
      images: [
        {
          url: `${site.url}/images/copinstant22-8-scaled.jpg`,
          width: 2560,
          height: 2048,
          alt: "Copinstant León",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}
