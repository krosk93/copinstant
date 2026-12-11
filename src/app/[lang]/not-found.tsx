import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { Icon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";

export default async function NotFound() {
  const lang = await rootLang();
  const dict = getDictionary(lang);

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="grid-paper absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className="container-page relative flex min-h-[55vh] flex-col justify-center py-20">
        <p className="eyebrow">404</p>
        <h1 className="display-lg mt-5 max-w-2xl">{dict.notFound.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          {dict.notFound.description}
        </p>
        <Link href={`/${lang}`} className="btn btn-primary mt-8 self-start">
          <Icon name="arrow-left" size={17} />
          {dict.notFound.cta}
        </Link>
      </div>
    </section>
  );
}
