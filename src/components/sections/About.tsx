import { about } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-paper py-20 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col justify-between gap-10 lg:col-span-7">
          <SectionHeader
            id="about-heading"
            number="01"
            label={about.label}
            title={about.headline}
          />
          <Reveal delay={0.1}>
            <p className="text-muted max-w-xl text-lg leading-relaxed text-pretty">{about.body}</p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
          <dl className="border-line border-t">
            {about.facts.map((fact) => (
              <div key={fact.label} className="border-line border-b py-4">
                <dt className="text-muted font-mono text-[0.7rem] tracking-[0.14em] uppercase">
                  {fact.label}
                </dt>
                <dd className="font-display text-ink mt-1 text-2xl font-semibold sm:text-3xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
