import { Icon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Faq({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <section className="section">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </div>
        <div className="border-t border-line">
          {items.map((item, index) => (
            <details
              key={item.q}
              className="group border-b border-line py-5"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                <span className="font-display text-base font-semibold leading-snug tracking-[-0.01em] sm:text-lg">
                  {item.q}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-brand group-hover:text-brand">
                  <Icon
                    name="plus"
                    size={15}
                    className="transition-transform duration-300 group-open:rotate-45"
                  />
                </span>
              </summary>
              <p className="mt-3 max-w-2xl pr-8 text-sm leading-relaxed text-muted sm:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
