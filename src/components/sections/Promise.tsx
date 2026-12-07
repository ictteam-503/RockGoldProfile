import { promise } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function OurPromise() {
  return (
    <section
      aria-labelledby="promise-heading"
      data-surface="brand"
      className="bg-brand text-paper bg-blueprint py-24 sm:py-36"
    >
      <div className="container-page">
        <p className="label-mono text-paper/80">{promise.label}</p>
        <div aria-hidden className="bg-paper mt-16 h-1 w-14 sm:mt-24" />
        <Reveal>
          <h2
            id="promise-heading"
            className="font-display mt-8 text-[clamp(2.75rem,5.6vw,6.5rem)] leading-[0.95] font-semibold tracking-tight text-balance"
          >
            <span className="block">{promise.lines[0]}</span>{" "}
            <span className="block">{promise.lines[1]}</span>
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
