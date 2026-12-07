"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Tracks which home-page section is currently in view. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!enabled) return;
    const sections = navItems
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    let frame = 0;
    const update = () => {
      frame = 0;
      // At the very bottom the last section may be too short to reach the trigger line.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(sections[sections.length - 1]?.id ?? "home");
        return;
      }
      // Active = the last section whose top has passed a line ~35% down the viewport.
      const line = window.innerHeight * 0.35;
      let current = "home";
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return enabled ? active : null;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const hrefFor = (id: string) => (id === "home" ? (isHome ? "#home" : "/") : `/#${id}`);
  const pdfActive = pathname === "/company-profile";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-paper/95 supports-[backdrop-filter]:bg-paper/85 backdrop-blur"
          : "bg-paper border-transparent",
      )}
    >
      <a
        href="#main"
        className="label-mono bg-brand text-paper sr-only px-4 py-3 focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="container-page flex h-16 max-w-[90rem] items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Rock Gold Trading — home"
        >
          <Image
            src="/logos/mark.png"
            alt=""
            width={280}
            height={280}
            className="size-9"
            priority
          />
          <span className="font-display text-ink hidden text-lg leading-none font-bold tracking-wide uppercase sm:block">
            Rock Gold
            <span className="text-muted block font-mono text-[0.6rem] font-bold tracking-[0.18em]">
              Trading &amp; Equipment Rentals
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center xl:flex">
          {navItems.slice(1).map((item) => {
            const isActive = active === item.sectionId;
            return (
              <li key={item.sectionId}>
                <a
                  href={hrefFor(item.sectionId)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative px-2 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors 2xl:px-3",
                    "after:bg-brand after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform after:duration-300 2xl:after:inset-x-3",
                    "hover:text-brand hover:after:scale-x-100",
                    isActive ? "text-brand after:scale-x-100" : "text-ink/80",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/company-profile"
            aria-current={pdfActive ? "page" : undefined}
            className={cn(
              "hidden min-h-10 items-center gap-2 px-4 font-mono text-[0.68rem] font-bold tracking-[0.1em] whitespace-nowrap uppercase transition-colors sm:inline-flex",
              pdfActive ? "bg-ink text-paper" : "bg-brand text-paper hover:bg-brand-dark",
            )}
          >
            <FileText aria-hidden className="size-4" />
            Company Profile PDF
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="text-ink hover:text-brand inline-flex size-11 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile / tablet navigation */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-line bg-paper h-[calc(100dvh-4rem)] overflow-y-auto border-t xl:hidden"
      >
        <ul className="container-page grid gap-px py-4 sm:grid-cols-2 sm:gap-x-8">
          {navItems.map((item, i) => {
            const isActive = active === item.sectionId;
            return (
              <li key={item.sectionId} className="border-line border-b">
                <a
                  href={hrefFor(item.sectionId)}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "flex min-h-14 items-baseline gap-4 py-3 transition-colors",
                    isActive ? "text-brand" : "text-ink hover:text-brand",
                  )}
                >
                  <span className="text-brand font-mono text-xs font-bold">
                    {String(i).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl font-semibold uppercase">
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="container-page pb-8">
          <Link
            href="/company-profile"
            onClick={() => setOpen(false)}
            className="bg-brand text-paper hover:bg-brand-dark flex min-h-14 items-center justify-center gap-2 font-mono text-xs font-bold tracking-[0.12em] uppercase"
          >
            <FileText aria-hidden className="size-4" />
            View Company Profile PDF
          </Link>
        </div>
      </div>
    </header>
  );
}
