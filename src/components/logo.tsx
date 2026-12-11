import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assets";
import { localePath } from "@/lib/i18n";

export function Logo({
  lang,
  ariaLabel,
  variant = "default",
  className = "",
  priority = false,
}: {
  lang: string;
  ariaLabel: string;
  variant?: "default" | "light";
  className?: string;
  priority?: boolean;
}) {
  const src =
    variant === "light"
      ? "/copinstant-logo-light.svg"
      : "/copinstant-logo.svg";

  return (
    <Link
      href={localePath(lang)}
      aria-label={ariaLabel}
      className={`group inline-flex items-center ${className}`}
    >
      <Image
        src={assetPath(src)}
        alt=""
        width={375}
        height={75}
        priority={priority}
        unoptimized
        className="h-9 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-10"
      />
    </Link>
  );
}
