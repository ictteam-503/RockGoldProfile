"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import type { Milestone } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Scroll-driven roadmap: a progress rail fills as the visitor scrolls and each
 * milestone lights up when the rail reaches it. All content stays visible.
 */
export function TimelineTrack({ milestones }: { milestones: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const [reached, setReached] = useState(reduce ? milestones.length : 1);
  const [focused, setFocused] = useState<number | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (reduce) return;
    setReached(Math.max(1, Math.ceil(p * milestones.length + 0.001)));
  });

  const scale = reduce ? 1 : scrollYProgress;

  return (
    <div className="relative mt-14 sm:mt-20">
      {/* Rail: horizontal on desktop, vertical on mobile */}
      <div
        aria-hidden
        className="bg-line-strong absolute top-0 left-[7px] h-full w-px lg:left-0 lg:h-px lg:w-full"
      />
      <motion.div
        aria-hidden
        style={{ scaleY: scale }}
        className="bg-brand absolute top-0 left-[7px] h-full w-0.5 origin-top lg:hidden"
      />
      <motion.div
        aria-hidden
        style={{ scaleX: scale }}
        className="bg-brand absolute top-0 left-0 hidden h-0.5 w-full origin-left lg:block"
      />

      <ol ref={ref} className="relative grid gap-10 lg:grid-cols-6 lg:gap-6">
        {milestones.map((m, i) => {
          const isLit = i < reached || focused === i;
          return (
            <li
              key={`${m.year}-${m.title}`}
              tabIndex={0}
              onFocus={() => setFocused(i)}
              onBlur={() => setFocused(null)}
              onMouseEnter={() => setFocused(i)}
              onMouseLeave={() => setFocused(null)}
              className="group relative pl-9 outline-offset-8 lg:pt-8 lg:pl-0"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-1.5 left-0 size-[15px] rounded-full border-2 transition-colors duration-300 lg:-top-[7px]",
                  isLit ? "border-brand bg-brand" : "border-line-strong bg-stone",
                )}
              />
              <p
                className={cn(
                  "font-display text-5xl leading-none font-semibold transition-colors duration-300",
                  isLit ? "text-ink" : "text-ink/35",
                )}
              >
                {m.year}
              </p>
              <h3 className="text-brand mt-3 font-mono text-sm font-bold tracking-wide">
                {m.title}
              </h3>
              <p className="text-muted mt-2 text-[0.95rem] leading-relaxed">{m.description}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
