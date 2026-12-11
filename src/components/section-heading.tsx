export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  tone = "default",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "default" | "light";
}) {
  const isLight = tone === "light";

  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow ? (
        <p
          className={`eyebrow ${align === "center" ? "justify-center before:hidden" : ""} ${
            isLight ? "text-[#ff9c8a]" : ""
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`display-lg mt-4 ${isLight ? "text-paper" : "text-ink"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isLight ? "text-paper/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
