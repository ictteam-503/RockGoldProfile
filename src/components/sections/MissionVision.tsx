import { Eye, Target } from "lucide-react";
import { missionVision } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const blocks = [
  { title: "Mission", text: missionVision.mission, Icon: Target },
  { title: "Vision", text: missionVision.vision, Icon: Eye },
];

export function MissionVision() {
  return (
    <section
      id="mission-vision"
      aria-labelledby="mission-vision-heading"
      className="bg-paper py-20 sm:py-28"
    >
      <div className="container-page">
        <SectionHeader
          id="mission-vision-heading"
          number="03"
          label={missionVision.label}
          title={missionVision.headline}
          intro={missionVision.intro}
        />
        <div className="mt-14 grid gap-10 sm:mt-20 md:grid-cols-2 md:gap-12">
          {blocks.map(({ title, text, Icon }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <article className="border-ink border-t pt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-brand font-mono text-sm font-bold tracking-wide">{title}</h3>
                  <Icon aria-hidden className="text-brand size-5" strokeWidth={1.75} />
                </div>
                <p className="text-ink mt-4 text-lg leading-relaxed text-pretty sm:text-xl">
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
