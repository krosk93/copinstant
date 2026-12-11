import { CtaBand } from "@/components/cta-band";
import { Icon, PlaneMark } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { PrintPricingTables } from "@/components/print-pricing-tables";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { formatPrice, getDictionary, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { extras as priceExtras } from "@/lib/prices";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return pageMetadata(lang, "print");
}

export default async function PrintPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const t = dict.print;
  const l = lang as "es" | "en";

  const extraGroups = [
    {
      key: "laminate",
      title: t.extras.laminate,
      icon: "layers" as const,
      items: priceExtras.laminate,
    },
    {
      key: "scan",
      title: t.extras.scan,
      icon: "scan" as const,
      items: priceExtras.scan,
    },
    {
      key: "cut",
      title: t.extras.cut,
      icon: "scissors" as const,
      items: priceExtras.cut,
    },
  ];

  return (
    <>
      <PageHero {...t.hero} />

      <section className="container-page pt-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-paper sm:p-8">
            <div
              aria-hidden="true"
              className="halftone absolute inset-0 opacity-[0.08]"
            />
            <PlaneMark
              aria-hidden="true"
              className="absolute -right-8 -top-10 h-40 w-40 rotate-6 text-white/[0.07]"
            />
            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <span className="inline-flex rounded-full bg-brand px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-white">
                  {t.bond.tag}
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                  {t.bond.title}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/60 sm:text-base">
                  {t.bond.description}
                </p>
              </div>
              <a
                href={site.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary shrink-0"
              >
                {t.bond.cta}
                <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.pricing.eyebrow}
              title={t.pricing.title}
              description={t.pricing.description}
            />
          </Reveal>
          <Reveal className="mt-10">
            <PrintPricingTables
              lang={lang}
              copiesLabel={dict.common.copies}
              storeLabel={dict.common.storePrice}
              webLabel={dict.common.webPrice}
              note={t.pricing.note}
            />
          </Reveal>
        </div>
      </section>

      <section className="section border-y border-line bg-paper-2/60">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.extras.eyebrow}
              title={t.extras.title}
              description={t.extras.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {extraGroups.map((group, index) => (
              <Reveal key={group.key} delay={index * 70} className="h-full">
                <div className="card h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon name={group.icon} size={21} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">
                    {group.title}
                  </h3>
                  <dl className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <div
                        key={item.label.es}
                        className="flex items-baseline justify-between gap-4 border-b border-line/70 pb-2 text-sm last:border-0 last:pb-0"
                      >
                        <dt className="text-muted">{item.label[l]}</dt>
                        <dd className="font-semibold tabular-nums">
                          {formatPrice(item.price, lang)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.formats.eyebrow}
              title={t.formats.title}
              description={t.formats.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {t.formats.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} className="h-full">
                <div className="card card-hover flex h-full gap-4 p-6">
                  <span className="mt-1 font-display text-sm font-bold text-brand">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.cta.eyebrow}
        title={t.cta.title}
        description={t.cta.description}
        primary={{ label: t.cta.primary, href: site.shopUrl, external: true }}
        secondary={{
          label: t.cta.secondary,
          href: localePath(lang, "/encuadernacion"),
        }}
      />
    </>
  );
}
