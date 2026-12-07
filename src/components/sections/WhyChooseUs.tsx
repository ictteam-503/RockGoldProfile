import { CalendarRange, Handshake, Layers, ShieldCheck, Wrench } from "lucide-react";
import { whyChooseUs, whyChooseUsIntro } from "@/data/services";
import { pad2 } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = [Handshake, Layers, Wrench, CalendarRange, ShieldCheck];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" aria-labelledby="why-heading" className="bg-stone py-20 sm:py-28">
      <div className="container-page">
        <SectionHeader
          id="why-heading"
          number="10"
          label={whyChooseUsIntro.label}
          title={whyChooseUsIntro.headline}
        />
        <ol className="mt-14 grid gap-x-6 gap-y-12 sm:mt-20 sm:grid-cols-2 lg:grid-cols-5">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i] ?? Handshake;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.06}
                className="group border-ink border-t pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-brand font-mono text-xs font-bold">{pad2(i + 1)}</span>
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="text-muted group-hover:text-brand size-6 transition-colors duration-300"
                  />
                </div>
                <h3 className="font-display text-ink mt-5 text-3xl leading-[0.95] font-semibold uppercase">
                  {item.title}
                </h3>
                <p className="text-muted mt-3 leading-relaxed">{item.description}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
