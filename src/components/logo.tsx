import Link from "next/link";
import { localePath } from "@/lib/i18n";
import { PlaneMark } from "./icons";

export function Logo({
  lang,
  ariaLabel,
  variant = "default",
  className = "",
}: {
  lang: string;
  ariaLabel: string;
  variant?: "default" | "light";
  className?: string;
}) {
  return (
    <Link
      href={localePath(lang)}
      aria-label={ariaLabel}
      className={`group inline-flex items-center gap-2 ${className}`}
    >
      <span className="inline-flex h-10 w-10 items-center justify-center">
        <PlaneMark className="h-8 w-8 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6" />
      </span>
      <span
        className={`font-display text-[1.5rem] font-extrabold leading-none tracking-[-0.055em] ${
          variant === "light" ? "text-paper" : "text-ink"
        }`}
      >
        copinstant
      </span>
    </Link>
  );
}
