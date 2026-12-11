import { CtaBand } from "@/components/cta-band";
import { Icon, type IconName } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getDictionary, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return pageMetadata(lang, "stationery");
}

const categoryIcons: IconName[] = [
  "binding",
  "stationery",
  "layers",
  "store",
  "sparkle",
  "star",
];

const shippingIcons: IconName[] = ["store", "truck", "map-pin"];

export default async function StationeryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const t = dict.stationery;

  return (
    <>
      <PageHero {...t.hero} />

      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.categories.eyebrow}
              title={t.categories.title}
              description={t.categories.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.categories.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} className="h-full">
                <div className="card card-hover h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon name={categoryIcons[index]} size={21} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">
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

      <section className="section border-y border-line bg-paper-2/60">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <Reveal>
              <SectionHeading
                eyebrow={t.shipping.eyebrow}
                title={t.shipping.title}
                description={t.shipping.description}
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {t.shipping.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 70} className="h-full">
                  <div className="card h-full p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper-2 text-ink">
                      <Icon name={shippingIcons[index]} size={19} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.cta.eyebrow}
        title={t.cta.title}
        description={t.cta.description}
        primary={{
          label: t.cta.primary,
          href: site.catalogUrl,
          external: true,
        }}
        secondary={{
          label: t.cta.secondary,
          href: localePath(lang, "/contacto"),
        }}
      />
    </>
  );
}
