import { Icon } from "./icons";

export function PageHero({
  eyebrow,
  title,
  description,
  badges,
}: {
  eyebrow: string;
  title: string;
  description: string;
  badges?: string[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div
        aria-hidden="true"
        className="grid-paper absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-brand-soft blur-3xl"
      />
      <div className="container-page relative py-14 md:py-20">
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-lg mt-5">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {description}
          </p>
          {badges?.length ? (
            <ul className="mt-7 flex flex-wrap gap-2">
              {badges.map((badge) => (
                <li key={badge} className="chip">
                  <Icon name="check" size={14} className="text-brand" />
                  {badge}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
