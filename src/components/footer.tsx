import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries/es";
import { site } from "@/lib/site";
import { Icon } from "./icons";
import { Logo } from "./logo";

const services = [
  { key: "print", href: "/impresion" },
  { key: "binding", href: "/encuadernacion" },
  { key: "stationery", href: "/papeleria" },
  { key: "thesis", href: "/tesis" },
] as const;

export function Footer({
  lang,
  dict,
}: {
  lang: string;
  dict: Dictionary;
}) {
  const nav = dict.nav;
  const footer = dict.footer;

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-page relative z-10 pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.9fr]">
          <div>
            <Logo lang={lang} ariaLabel={nav.home} variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
              {footer.tagline}
            </p>
            <a
              href={site.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6"
            >
              {nav.order}
              <Icon name="arrow-up-right" size={16} />
            </a>
            <p className="mt-3 text-xs text-paper/55">{footer.shopNote}</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em] text-paper/55">
                {footer.servicesTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {services.map((service) => (
                  <li key={service.key}>
                    <Link
                      href={`/${lang}${service.href}`}
                      className="text-paper/75 transition-colors hover:text-white"
                    >
                      {nav[service.key]}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={`/${lang}/contacto`}
                    className="text-paper/75 transition-colors hover:text-white"
                  >
                    {nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em] text-paper/55">
                {footer.contactTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={site.phoneHref}
                    className="flex items-start gap-2 text-paper/75 transition-colors hover:text-white"
                  >
                    <Icon name="phone" size={15} className="mt-0.5 shrink-0 text-brand" />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={site.emailHref}
                    className="flex items-start gap-2 break-all text-paper/75 transition-colors hover:text-white"
                  >
                    <Icon name="mail" size={15} className="mt-0.5 shrink-0 text-brand" />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 text-paper/75 transition-colors hover:text-white"
                  >
                    <Icon name="map-pin" size={15} className="mt-0.5 shrink-0 text-brand" />
                    <span>
                      {site.address.street}
                      <br />
                      {site.address.city}
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em] text-paper/55">
                {footer.hoursTitle}
              </h3>
              <dl className="mt-4 space-y-3 text-sm text-paper/75">
                <div>
                  <dt className="text-paper/60">{footer.weekdays}</dt>
                  <dd>8:30 – 14:00 · 14:30 – 19:30</dd>
                </div>
                <div>
                  <dt className="text-paper/60">{footer.saturday}</dt>
                  <dd>10:00 – 14:00</dd>
                </div>
                <div>
                  <dt className="text-paper/60">{footer.sunday}</dt>
                  <dd>{footer.closed}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © Copinstant. {footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={site.legal.notice}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {footer.legalNotice}
            </a>
            <a
              href={site.legal.privacy}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {footer.privacy}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="map-pin" size={13} className="text-brand" />
              {footer.madeIn}
            </span>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap pb-2 text-center font-display text-[clamp(4.5rem,15vw,13rem)] font-semibold leading-none tracking-[-0.015em] text-paper/[0.045]"
      >
        copinstant
      </p>
    </footer>
  );
}
