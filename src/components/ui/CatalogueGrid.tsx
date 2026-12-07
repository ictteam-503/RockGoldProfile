import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CatalogueItem } from "@/types";
import { mailto } from "@/data/contact";
import { cn, pad2 } from "@/lib/utils";

interface CatalogueGridProps {
  items: CatalogueItem[];
  /** Used in the inquiry email subject, e.g. "Equipment rental". */
  inquiryType: string;
  /** Tailwind grid-cols classes for each breakpoint. */
  columns: string;
  size?: "sm" | "lg";
  label: string;
}

/**
 * Numbered catalogue grid mirroring the printed profile. Every cell is a
 * shortcut that opens a pre-filled inquiry email for that item.
 */
export function CatalogueGrid({
  items,
  inquiryType,
  columns,
  size = "sm",
  label,
}: CatalogueGridProps) {
  return (
    <ul aria-label={label} className={cn("border-line-strong grid border-t border-l", columns)}>
      {items.map((item, i) => (
        <li key={item.slug} className="border-line-strong flex border-r border-b">
          <a
            href={mailto(
              `${inquiryType} inquiry: ${item.name}`,
              `Hello Rock Gold Trading,\n\nI would like to inquire about: ${item.name}\n\nProject location:\nQuantity / duration:\n\nName:\nCompany:\nContact number:\n`,
            )}
            aria-label={`${item.name} — send an inquiry email`}
            className={cn(
              "group hover:bg-brand hover:text-paper relative flex w-full flex-col justify-between gap-6 transition-colors duration-300",
              size === "lg" ? "min-h-40 p-6 sm:p-7" : "min-h-32 p-4 sm:p-5",
            )}
          >
            {item.image ? (
              <Image
                src={item.image}
                alt=""
                width={640}
                height={420}
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            ) : null}
            <div className="flex items-start justify-between gap-2">
              <span className="text-brand group-hover:text-paper/80 font-mono text-xs font-bold transition-colors">
                {pad2(i + 1)}
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 -translate-x-1 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            </div>
            <span
              className={cn(
                "font-display leading-[0.95] font-semibold uppercase",
                size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl",
              )}
            >
              {item.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
