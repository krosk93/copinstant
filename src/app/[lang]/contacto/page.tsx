import { Icon, type IconName } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return pageMetadata(lang, "contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const t = dict.contact;
  const footer = dict.footer;

  const cards: {
    icon: IconName;
    title: string;
    value: string;
    note: string;
    href?: string;
    external?: boolean;
  }[] = [
    {
      icon: "phone",
      title: t.cards.phone,
      value: site.phone,
      note: t.cards.phoneNote,
      href: site.phoneHref,
    },
    {
      icon: "mail",
      title: t.cards.email,
      value: site.email,
      note: t.cards.emailNote,
      href: site.emailHref,
    },
    {
      icon: "map-pin",
      title: t.cards.address,
      value: site.address.full,
      note: t.cards.addressNote,
      href: site.mapsUrl,
      external: true,
    },
    {
      icon: "clock",
      title: t.cards.hours,
      value: "8:30 – 14:00 · 14:30 – 19:30",
      note: t.cards.hoursNote,
    },
  ];

  return (
    <>
      <PageHero {...t.hero} />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, index) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icon name={card.icon} size={19} />
                  </span>
                  <h2 className="mt-4 font-sans text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                    {card.title}
                  </h2>
                  <p className="mt-2 break-words font-display text-base font-semibold leading-snug tracking-[-0.01em]">
                    {card.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {card.note}
                  </p>
                </>
              );

              return (
                <Reveal key={card.title} delay={index * 60} className="h-full">
                  {card.href ? (
                    <a
                      href={card.href}
                      {...(card.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="card card-hover flex h-full flex-col p-5"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="card flex h-full flex-col p-5">
                      {content}
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="flex h-full flex-col">
                <div className="relative min-h-[24rem] flex-1 overflow-hidden rounded-[2rem] border border-line bg-paper-2">
                  <iframe
                    title={t.map.title}
                    src={site.mapsEmbed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full grayscale-[0.35] transition-[filter] duration-500 hover:grayscale-0"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="max-w-lg text-xs leading-relaxed text-muted">
                    {t.map.description}
                  </p>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow shrink-0 text-sm"
                  >
                    {t.map.cta}
                    <Icon name="arrow-up-right" size={15} />
                  </a>
                </div>
              </div>
            </Reveal>

            <div className="grid content-start gap-4">
              <Reveal>
                <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-paper">
                  <div
                    aria-hidden="true"
                    className="halftone absolute inset-0 opacity-[0.08]"
                  />
                  <p className="relative text-[0.68rem] font-bold uppercase tracking-[0.14em] text-brand">
                    {t.order.eyebrow}
                  </p>
                  <h2 className="relative mt-3 font-display text-2xl font-semibold tracking-[-0.015em]">
                    {t.order.title}
                  </h2>
                  <p className="relative mt-2 text-sm leading-relaxed text-paper/60">
                    {t.order.description}
                  </p>
                  <div className="relative mt-6 flex flex-col gap-2 sm:flex-row">
                    <a
                      href={site.shopUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary flex-1"
                    >
                      {t.order.cta}
                      <Icon name="arrow-up-right" size={15} />
                    </a>
                    <a
                      href={site.emailHref}
                      className="btn btn-ghost-light flex-1"
                    >
                      {t.order.emailCta}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="rounded-[2rem] border border-line bg-paper-2/70 p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                      <Icon name="sparkle" size={19} />
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-semibold">
                        {t.special.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {t.special.text}
                      </p>
                    </div>
                  </div>
                  <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">{footer.weekdays}</dt>
                      <dd className="text-right font-medium tabular-nums">
                        8:30 – 14:00 · 14:30 – 19:30
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">{footer.saturday}</dt>
                      <dd className="text-right font-medium tabular-nums">
                        10:00 – 14:00
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">{footer.sunday}</dt>
                      <dd className="text-right font-medium">{footer.closed}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
