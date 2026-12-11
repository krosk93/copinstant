import { BindingTables } from "@/components/binding-tables";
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
  return pageMetadata(lang, "binding");
}

const typeIcons: Record<string, IconName> = {
  spiral: "binding",
  thermal: "layers",
  pur: "file",
  sewn: "sparkle",
};

export default async function BindingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const t = dict.binding;

  return (
    <>
      <PageHero {...t.hero} />

      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.types.eyebrow}
              title={t.types.title}
              description={t.types.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {t.types.items.map((item, index) => (
              <Reveal key={item.key} delay={index * 70} className="h-full">
                <div className="card card-hover flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                      <Icon name={typeIcons[item.key]} size={23} />
                    </span>
                    {item.tag ? (
                      <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-brand">
                        {item.tag}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm">
                    <span className="flex items-center gap-1.5 text-muted">
                      <Icon name="check" size={15} className="text-brand" />
                      {item.bestFor}
                    </span>
                    <span className="ml-auto font-display font-semibold text-ink">
                      {item.price}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-paper-2/60">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t.priceTable.eyebrow}
              title={t.priceTable.title}
              description={t.priceTable.description}
            />
          </Reveal>
          <Reveal className="mt-10">
            <BindingTables lang={lang} labels={t.priceTable} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow={t.cta.eyebrow}
        title={t.cta.title}
        description={t.cta.description}
        primary={{ label: t.cta.primary, href: site.shopUrl, external: true }}
        secondary={{
          label: t.cta.secondary,
          href: localePath(lang, "/contacto"),
        }}
      />
    </>
  );
}
