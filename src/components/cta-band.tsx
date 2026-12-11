import Link from "next/link";
import { PlaneMark } from "./icons";

type CtaAction = {
  label: string;
  href: string;
  external?: boolean;
};

function CtaLink({
  action,
  className,
}: {
  action: CtaAction;
  className: string;
}) {
  if (action.external) {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {action.label}
      </a>
    );
  }

  if (action.href.startsWith("/")) {
    return (
      <Link href={action.href} className={className}>
        {action.label}
      </Link>
    );
  }

  return (
    <a href={action.href} className={className}>
      {action.label}
    </a>
  );
}

export function CtaBand({
  eyebrow,
  title,
  description,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primary: CtaAction;
  secondary?: CtaAction;
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div aria-hidden="true" className="halftone absolute inset-0 opacity-20" />
      <PlaneMark
        aria-hidden="true"
        className="absolute -right-10 -top-16 h-64 w-64 rotate-6 text-white/10 sm:-right-4 sm:h-80 sm:w-80"
      />
      <div className="container-page relative py-16 text-center md:py-20">
        {eyebrow ? (
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/70">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="display-lg mx-auto mt-4 max-w-3xl text-white">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaLink
            action={primary}
            className="btn btn-light w-full sm:w-auto"
          />
          {secondary ? (
            <CtaLink
              action={secondary}
              className="btn btn-ghost-light w-full sm:w-auto"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
