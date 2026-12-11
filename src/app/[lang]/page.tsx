import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { CopinstantPlane } from "@/components/copinstant-plane";
import { Icon, type IconName } from "@/components/icons";
import { PriceCalculator } from "@/components/price-calculator";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { assetPath } from "@/lib/assets";
import { getDictionary, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return pageMetadata(lang, "home");
}

const serviceIcons: Record<string, IconName> = {
  print: "printer",
  binding: "binding",
  stationery: "stationery",
  thesis: "thesis",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const t = dict.home;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.copinstant.com/#business",
    name: "Copinstant",
    description: dict.meta.home.description,
    url: `${site.url}/${lang}`,
    image: `${site.url}/images/copinstant22-8-scaled.jpg`,
    telephone: "+34605313089",
    email: site.email,
    priceRange: "€",
    address: {
      "@type": "PostalAddress",
      streetAddress: "C. Jaime Balmes, 8, Bajo",
      addressLocality: "León",
      postalCode: "24007",
      addressRegion: "Castilla y León",
      addressCountry: "ES",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "14:30",
        closes: "19:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "14:00",
      },
    ],
    areaServed: {
      "@type": "City",
      name: "León",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="grid-paper absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-32 top-16 h-72 w-72 rounded-full bg-brand-soft blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-1/2 h-64 w-64 rounded-full bg-[#f4b740]/10 blur-3xl"
        />

        <div className="container-page relative">
          <div className="grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:py-20">
            <div className="animate-fade-up">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {t.hero.eyebrow}
              </p>
              <h1 className="display-xl mt-6">
                {t.hero.title}{" "}
                <span className="relative inline-block text-brand">
                  {t.hero.accent}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 16"
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-brand/50 sm:-bottom-3"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 11C48 4 112 3 238 9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
                {t.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={site.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Icon name="upload" size={18} />
                  {t.hero.primary}
                </a>
                <Link
                  href={localePath(lang, "/impresion")}
                  className="btn btn-outline"
                >
                  {t.hero.secondary}
                  <Icon name="arrow-right" size={17} />
                </Link>
              </div>

              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                {t.hero.callHint}
                <a
                  href={site.phoneHref}
                  className="font-semibold text-ink underline decoration-brand/40 underline-offset-4 transition-colors hover:text-brand"
                >
                  {site.phone}
                </a>
              </p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {t.hero.badges.map((badge) => (
                  <li key={badge} className="chip">
                    <Icon name="check" size={14} className="text-brand" />
                    {badge}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative animate-fade-up delay-1">
              <div className="relative mx-auto max-w-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-paper-2 shadow-[0_40px_100px_-60px_rgba(21,21,15,0.8)]">
                  <Image
                    src={assetPath("/images/copinstant22-6-scaled.jpg")}
                    alt={t.hero.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 90vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-paper/95 p-4 text-ink shadow-lg backdrop-blur transition-colors hover:bg-white"
                  >
                    <div className="min-w-0">
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                        {t.hero.imageNote}
                      </p>
                      <p className="truncate font-display text-sm font-semibold">
                        Jaime Balmes, 8 · Bajo
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Icon name="map-pin" size={17} />
                    </span>
                  </a>
                </div>

                <div className="animate-float absolute -left-3 top-7 rotate-[-6deg] rounded-2xl border border-line bg-white/95 px-4 py-3 text-ink shadow-xl sm:-left-8">
                  <p className="font-display text-2xl font-semibold leading-none text-brand">
                    {t.hero.imageBadge.value}
                  </p>
                  <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-muted">
                    {t.hero.imageBadge.label}
                  </p>
                </div>

                <div className="absolute -right-3 bottom-28 flex h-16 w-16 rotate-6 items-center justify-center rounded-full border border-line bg-[#fffdf9] text-brand shadow-xl sm:-right-6">
                  <CopinstantPlane className="h-10 w-10" />
                </div>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-3 divide-x divide-line border-t border-line py-7 sm:py-8">
            {t.hero.stats.map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                <dt className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50">
        <div className="container-page py-10 md:py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white">
                <Icon name="store" size={23} />
              </span>
              <div>
                <p className="eyebrow">{dict.family.eyebrow}</p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.015em] sm:text-3xl">
                  {dict.family.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {dict.family.description}
                </p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
              {dict.family.points.map((point) => (
                <li key={point} className="chip">
                  <Icon name="check" size={14} className="text-brand" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.services.eyebrow}
              title={t.services.title}
              description={t.services.description}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {t.services.items.map((item, index) => (
              <Reveal key={item.key} delay={index * 70} className="h-full">
                <Link
                  href={localePath(lang, item.href)}
                  className="card card-hover group flex h-full flex-col p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon name={serviceIcons[item.key]} size={24} />
                    </span>
                    <span className="font-display text-sm font-semibold tracking-[0.08em] text-muted/50">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-paper px-2.5 py-1 text-[0.7rem] font-semibold text-ink-soft"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span className="link-arrow mt-auto pt-6 text-sm">
                    {dict.common.moreInfo}
                    <Icon name="arrow-right" size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="halftone absolute inset-0 opacity-[0.07]" />
        <div className="container-page section relative">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
            <div>
              <SectionHeading
                tone="light"
                eyebrow={t.calculator.eyebrow}
                title={t.calculator.title}
                description={t.calculator.description}
              />
              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-paper/10 bg-white/[0.04] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Icon name="sparkle" size={18} />
                </span>
                <p className="text-sm leading-relaxed text-paper/70">
                  {t.calculator.promo}
                </p>
              </div>
            </div>
            <Reveal>
              <PriceCalculator
                lang={lang}
                labels={t.calculator}
                perCopy={dict.common.perCopy}
                shopUrl={site.shopUrl}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-paper-2/60">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.steps.eyebrow}
              title={t.steps.title}
              description={t.steps.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {t.steps.items.map((item, index) => (
              <Reveal key={item.step} delay={index * 80}>
                <div className="border-t border-ink/20 pt-5">
                  <p className="font-display text-sm font-semibold tracking-[0.1em] text-brand">
                    {item.step}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow={t.pricing.eyebrow}
                title={t.pricing.title}
                description={t.pricing.description}
              />
            </Reveal>
            <Link
              href={localePath(lang, "/impresion")}
              className="link-arrow shrink-0 text-sm"
            >
              {t.pricing.cta}
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {t.pricing.cards.map((card, index) => (
              <Reveal key={card.title} delay={index * 80} className="h-full">
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 sm:p-9 ${
                    card.featured
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-[#fffdf9] text-ink"
                  }`}
                >
                  {card.featured ? (
                    <div
                      aria-hidden="true"
                      className="halftone absolute inset-0 opacity-[0.08]"
                    />
                  ) : null}
                  <div className="relative flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold">{card.title}</h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] ${
                        card.featured
                          ? "bg-brand text-white"
                          : "bg-brand-soft text-brand"
                      }`}
                    >
                      {dict.common.webPrice}
                    </span>
                  </div>
                  <p className="relative mt-6 font-display text-5xl font-semibold tracking-[-0.01em] sm:text-6xl">
                    {card.price}
                  </p>
                  <p
                    className={`relative mt-1 text-sm ${
                      card.featured ? "text-paper/55" : "text-muted"
                    }`}
                  >
                    {card.unit}
                  </p>
                  <ul className="relative mt-6 space-y-2.5">
                    {card.details.map((detail) => (
                      <li
                        key={detail}
                        className={`flex items-start gap-2 text-sm ${
                          card.featured ? "text-paper/80" : "text-ink-soft"
                        }`}
                      >
                        <Icon
                          name="check"
                          size={16}
                          className={`mt-0.5 shrink-0 ${
                            card.featured ? "text-[#7ee2a8]" : "text-brand"
                          }`}
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={localePath(lang, card.href)}
                    className={`link-arrow relative mt-auto pt-7 text-sm ${
                      card.featured ? "text-[#ff9c8a]" : ""
                    }`}
                  >
                    {dict.common.seePrices}
                    <Icon name="arrow-right" size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {t.pricing.note}
          </p>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line shadow-[0_30px_80px_-60px_rgba(21,21,15,0.7)]">
              <Image
                src={assetPath("/images/fotos-tesis-reescal-4.jpg")}
                alt={t.thesis.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={t.thesis.eyebrow}
                title={t.thesis.title}
                description={t.thesis.description}
              />
            </Reveal>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.thesis.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 text-sm">
                  <Icon
                    name="check"
                    size={17}
                    className="mt-0.5 shrink-0 text-brand"
                  />
                  <span className="text-ink-soft">{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={localePath(lang, "/tesis")}
                className="btn btn-dark"
              >
                {t.thesis.cta}
                <Icon name="arrow-right" size={17} />
              </Link>
              <p className="text-xs font-medium text-muted">{t.thesis.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand text-white">
        <div aria-hidden="true" className="halftone absolute inset-0 opacity-[0.16]" />
        <CopinstantPlane className="absolute -right-12 -top-14 h-64 w-64 rotate-6 text-white/10 sm:h-80 sm:w-80" />
        <div className="container-page relative grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/70">
              {t.stationery.eyebrow}
            </p>
            <h2 className="display-lg mt-4 text-white">{t.stationery.title}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t.stationery.description}
            </p>
          </div>
          <div>
            <ul className="flex flex-wrap gap-2">
              {t.stationery.categories.map((category) => (
                <li
                  key={category}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold"
                >
                  {category}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={site.catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light"
              >
                {t.stationery.cta}
                <Icon name="arrow-up-right" size={16} />
              </a>
              <p className="text-xs text-white/65">{t.stationery.note}</p>
            </div>
          </div>
        </div>
      </section>

      <Faq eyebrow={t.faq.eyebrow} title={t.faq.title} items={t.faq.items} />

      <section className="section bg-paper-2/70">
        <div className="container-page grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={t.location.eyebrow}
                title={t.location.title}
                description={t.location.description}
              />
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={site.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-ink bg-ink p-5 text-paper transition-transform hover:-translate-y-0.5"
              >
                <Icon name="upload" size={20} className="text-brand" />
                <p className="mt-3 font-display text-lg font-semibold">
                  {t.location.orderTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-paper/60">
                  {t.location.orderText}
                </p>
              </a>
              <a
                href={site.phoneHref}
                className="group rounded-2xl border border-line bg-[#fffdf9] p-5 transition-transform hover:-translate-y-0.5"
              >
                <Icon name="phone" size={20} className="text-brand" />
                <p className="mt-3 font-display text-lg font-semibold">
                  {t.location.phoneTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {t.location.phoneText}
                </p>
              </a>
            </div>

            <div className="mt-3 rounded-2xl border border-line bg-[#fffdf9] p-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-lg font-semibold">
                  {t.location.hoursTitle}
                </h3>
                <Icon name="clock" size={18} className="text-brand" />
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">{dict.footer.weekdays}</dt>
                  <dd className="text-right font-medium tabular-nums">
                    8:30 – 14:00 · 14:30 – 19:30
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">{dict.footer.saturday}</dt>
                  <dd className="text-right font-medium tabular-nums">
                    10:00 – 14:00
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">{dict.footer.sunday}</dt>
                  <dd className="text-right font-medium">{dict.footer.closed}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                {t.location.hoursNote}
              </p>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="relative min-h-[22rem] flex-1 overflow-hidden rounded-[2rem] border border-line bg-paper-2">
              <iframe
                title={t.location.mapCta}
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[0.35] transition-[filter] duration-500 hover:grayscale-0"
              />
            </div>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline mt-4 self-start bg-[#fffdf9]"
            >
              <Icon name="map-pin" size={17} />
              {t.location.mapCta}
              <Icon name="arrow-up-right" size={15} />
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.cta.eyebrow}
        title={t.cta.title}
        description={t.cta.description}
        primary={{
          label: t.cta.primary,
          href: site.shopUrl,
          external: true,
        }}
        secondary={{
          label: t.cta.secondary,
          href: site.phoneHref,
        }}
      />
    </>
  );
}
