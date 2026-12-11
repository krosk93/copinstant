import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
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
  return pageMetadata(lang, "thesis");
}

export default async function ThesisPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const t = dict.thesis;

  return (
    <>
      <PageHero {...t.hero} />

      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.formats.eyebrow}
              title={t.formats.title}
              description={t.formats.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.formats.cards.map((card, index) => (
              <Reveal key={card.title} delay={index * 70} className="h-full">
                <div className="card h-full p-6">
                  <p className="font-display text-sm font-semibold tracking-[0.08em] text-brand">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold">
                    {card.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <Icon
                          name="check"
                          size={15}
                          className="mt-0.5 shrink-0 text-brand"
                        />
                        <span className="text-ink-soft">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-paper-2/60">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-brand shadow-[0_30px_80px_-60px_rgba(21,21,15,0.7)]">
              <Image
                src={assetPath("/images/fotos-tesis-reescal-4.jpg")}
                alt={t.included.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={t.included.eyebrow}
                title={t.included.title}
                description={t.included.description}
              />
            </Reveal>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.included.bullets.map((bullet) => (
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
            <a href={site.emailHref} className="link-arrow mt-7 text-sm">
              {dict.common.email}
              <Icon name="arrow-right" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.process.eyebrow}
              title={t.process.title}
            />
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {t.process.steps.map((step, index) => (
              <Reveal key={step.step} delay={index * 70}>
                <div className="border-t border-ink/20 pt-5">
                  <p className="font-display text-sm font-semibold tracking-[0.1em] text-brand">
                    {step.step}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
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
        primary={{
          label: t.cta.primary,
          href: localePath(lang, "/contacto"),
        }}
        secondary={{
          label: t.cta.secondary,
          href: site.phoneHref,
        }}
      />
    </>
  );
}
