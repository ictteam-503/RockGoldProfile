import { Award, Lightbulb, Scale, ShieldCheck, Users } from "lucide-react";
import { coreValues, coreValuesIntro } from "@/data/core-values";
import { pad2 } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = [ShieldCheck, Award, Users, Lightbulb, Scale];

export function CoreValues() {
  return (
    <section
      id="core-values"
      aria-labelledby="core-values-heading"
      className="bg-stone py-20 sm:py-28"
    >
      <div className="container-page">
        <SectionHeader
          id="core-values-heading"
          number="04"
          label={coreValuesIntro.label}
          title={coreValuesIntro.headline}
        />
        <ol className="border-line-strong mt-14 border-t sm:mt-20">
          {coreValues.map((value, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <Reveal as="li" key={value.title} delay={i * 0.05}>
                <div className="group border-line-strong hover:bg-paper grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-b py-6 transition-colors duration-300 sm:grid-cols-[4rem_1fr_2fr_auto] sm:items-center sm:gap-x-6 sm:px-4">
                  <span className="text-brand font-mono text-xs font-bold">{pad2(i + 1)}</span>
                  <h3 className="font-display text-ink text-3xl font-semibold uppercase transition-transform duration-300 group-hover:translate-x-1">
                    {value.title}
                  </h3>
                  <p className="text-muted col-start-2 text-base sm:col-start-auto sm:text-lg">
                    {value.description}
                  </p>
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="text-line-strong group-hover:text-brand hidden size-7 transition-colors duration-300 sm:block"
                  />
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
