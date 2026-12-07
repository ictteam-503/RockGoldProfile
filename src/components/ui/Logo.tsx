import Image from "next/image";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

const sources = {
  white: "/logos/company-logo-white.png",
  brand: "/logos/company-logo.png",
  dark: "/logos/company-logo-dark.png",
} as const;

interface LogoProps {
  tone?: keyof typeof sources;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** Official Rock Gold wordmark, extracted from the company profile cover. */
export function Logo({ tone = "brand", className, priority, sizes = "320px" }: LogoProps) {
  return (
    <Image
      src={sources[tone]}
      alt={company.name}
      width={1628}
      height={284}
      priority={priority}
      sizes={sizes}
      className={cn("h-auto w-full", className)}
    />
  );
}
