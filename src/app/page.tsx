import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { MissionVision } from "@/components/sections/MissionVision";
import { OurPromise } from "@/components/sections/Promise";
import { CoreValues } from "@/components/sections/CoreValues";
import { ClientGallery } from "@/components/sections/ClientGallery";
import { Services } from "@/components/sections/Services";
import { HeavyEquipment } from "@/components/sections/HeavyEquipment";
import { LightEquipment } from "@/components/sections/LightEquipment";
import { Materials } from "@/components/sections/Materials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Contact } from "@/components/sections/Contact";

/** The full company profile, one section per page of the printed document. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Timeline />
      <MissionVision />
      <OurPromise />
      <CoreValues />
      <ClientGallery />
      <Services />
      <HeavyEquipment />
      <LightEquipment />
      <Materials />
      <WhyChooseUs />
      <Contact />
    </>
  );
}
