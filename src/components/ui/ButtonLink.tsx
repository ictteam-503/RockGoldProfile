import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-paper hover:bg-brand-dark",
  secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
  ghost: "text-ink hover:text-brand",
  light: "bg-paper text-brand hover:bg-white",
  "outline-light": "border border-paper/60 text-paper hover:bg-paper hover:text-brand",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 px-5 py-3 font-mono text-xs font-bold tracking-[0.12em] uppercase transition-colors duration-200";

interface ButtonLinkProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  /** Render a plain <a> (files, mailto, tel, external) instead of next/link. */
  native?: boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  icon,
  native,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      ) : null}
    </>
  );

  if (native) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
