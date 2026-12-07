import { timeline, timelineIntro } from "@/data/timeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TimelineTrack } from "./TimelineTrack";

export function Timeline() {
  return (
    <section id="history" aria-labelledby="history-heading" className="bg-stone py-20 sm:py-28">
      <div className="container-page">
        <SectionHeader
          id="history-heading"
          number="02"
          label={timelineIntro.label}
          title={timelineIntro.headline}
        />
        <TimelineTrack milestones={timeline} />
      </div>
    </section>
  );
}
