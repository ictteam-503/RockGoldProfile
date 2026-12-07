import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  /** Chapter number from the printed profile, e.g. "01". */
  number?: string;
  label: string;
  title: string;
  intro?: string;
  tone?: "light" | "brand";
  className?: string;
  id?: string;
}

export function SectionHeader({
  number,
  label,
  title,
  intro,
  tone = "light",
  className,
  id,
}: SectionHeaderProps) {
  const onBrand = tone === "brand";
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className={cn("label-mono", onBrand ? "text-paper/80" : "text-brand")}>
        {number ? `${number} — ` : ""}
        {label}
      </p>
      <h2
        id={id}
        className={cn(
          "font-display mt-4 text-4xl leading-[0.98] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl",
          onBrand ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg",
            onBrand ? "text-paper/80" : "text-muted",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
