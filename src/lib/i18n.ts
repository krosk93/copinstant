import { notFound } from "next/navigation";
import { en } from "./dictionaries/en";
import { es, type Dictionary } from "./dictionaries/es";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const dictionaries: Record<Locale, Dictionary> = { es, en };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(lang: string): Dictionary {
  if (!isLocale(lang)) notFound();
  return dictionaries[lang];
}

export function localePath(lang: string, path = ""): string {
  return `/${lang}${path}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  if (/^\/(es|en)(\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(es|en)(?=\/|$)/, `/${target}`);
  }
  return `/${target}`;
}

export function formatCurrency(value: number, lang: string): string {
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPrice(value: number, lang: string): string {
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  }).format(value);
}

export function formatCompact(value: number, lang: string): string {
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB").format(value);
}
