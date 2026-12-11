"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries/es";
import { switchLocalePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Icon } from "./icons";
import { Logo } from "./logo";

const links = [
  { key: "print", href: "/impresion" },
  { key: "binding", href: "/encuadernacion" },
  { key: "stationery", href: "/papeleria" },
  { key: "thesis", href: "/tesis" },
  { key: "contact", href: "/contacto" },
] as const;

export function Header({
  lang,
  nav,
}: {
  lang: string;
  nav: Dictionary["nav"];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const otherLocale: Locale = lang === "es" ? "en" : "es";
  const otherHref = switchLocalePath(pathname, otherLocale);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header>
      <div className="bg-ink text-paper">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.7rem] font-medium tracking-[0.02em]">
          <p className="flex min-w-0 items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            <span className="truncate">{nav.topNote}</span>
          </p>
          <p className="hidden shrink-0 items-center gap-1.5 text-paper/60 sm:flex">
            <Icon name="map-pin" size={13} />
            {nav.topLocation}
          </p>
        </div>
      </div>

      <div className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <Logo lang={lang} ariaLabel={nav.home} priority />

          <nav className="hidden items-center gap-1 lg:flex" aria-label={nav.main}>
            {links.map((link) => {
              const href = `/${lang}${link.href}`;
              const active =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={link.key}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {nav[link.key]}
                  {active ? (
                    <span className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-brand" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="hidden items-center rounded-full border border-line bg-white/60 p-0.5 text-[0.7rem] font-bold sm:flex"
              aria-label={nav.language}
            >
              {(["es", "en"] as const).map((locale) => {
                const isCurrent = locale === lang;
                return isCurrent ? (
                  <span
                    key={locale}
                    aria-current="true"
                    className="rounded-full bg-ink px-2.5 py-1 text-paper"
                  >
                    {locale.toUpperCase()}
                  </span>
                ) : (
                  <Link
                    key={locale}
                    href={switchLocalePath(pathname, locale)}
                    hrefLang={locale}
                    className="rounded-full px-2.5 py-1 text-muted transition-colors hover:text-ink"
                  >
                    {locale.toUpperCase()}
                  </Link>
                );
              })}
            </div>

            <a
              href={site.phoneHref}
              className="hidden items-center gap-1.5 rounded-full px-2 py-2 text-sm font-semibold text-ink transition-colors hover:text-brand xl:flex"
            >
              <Icon name="phone" size={16} />
              {nav.phone}
            </a>

            <a
              href={site.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden !min-h-[2.6rem] !px-4 !py-2.5 text-sm md:inline-flex"
            >
              {nav.order}
              <Icon name="arrow-up-right" size={15} />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={nav.menu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/60 text-ink transition-colors hover:bg-white lg:hidden"
            >
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={nav.menu}
          className="fixed inset-0 z-[60] flex flex-col bg-paper lg:hidden"
        >
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line px-5">
            <Logo lang={lang} ariaLabel={nav.home} priority />
            <button
              type="button"
              onClick={() => setOpen(false)}
              autoFocus
              aria-label={nav.close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/60 text-ink"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-10 pt-6">
            <nav className="divide-y divide-line border-y border-line" aria-label={nav.main}>
              {links.map((link) => {
                const href = `/${lang}${link.href}`;
                const active =
                  pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={link.key}
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <span
                      className={`font-display text-[1.75rem] font-semibold tracking-[-0.015em] ${
                        active ? "text-brand" : "text-ink"
                      }`}
                    >
                      {nav[link.key]}
                    </span>
                    <Icon
                      name="arrow-right"
                      size={20}
                      className={active ? "text-brand" : "text-muted"}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 grid gap-3 text-sm">
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 font-semibold text-ink"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Icon name="phone" size={17} />
                </span>
                {nav.phone}
              </a>
              <a
                href={site.emailHref}
                className="flex items-center gap-3 font-medium text-muted"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper-2 text-ink">
                  <Icon name="mail" size={17} />
                </span>
                {site.email}
              </a>
              <p className="flex items-center gap-3 font-medium text-muted">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper-2 text-ink">
                  <Icon name="map-pin" size={17} />
                </span>
                {site.address.full}
              </p>
            </div>

            <a
              href={site.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-8 w-full"
            >
              {nav.order}
              <Icon name="arrow-up-right" size={17} />
            </a>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm">
              <span className="text-muted">{nav.language}:</span>
              <Link
                href={otherHref}
                hrefLang={otherLocale}
                onClick={() => setOpen(false)}
                className="font-semibold text-brand underline decoration-brand/30"
              >
                {otherLocale === "es" ? "Español" : "English"}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
