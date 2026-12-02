import Hero from "../sections/Hero";
import ServicesSection from "../sections/ServicesSection";
import WorkSection from "../sections/WorkSection";
import ProcessSection from "../sections/ProcessSection";
import AboutSection from "../sections/AboutSection";
import CtaBand from "../sections/CtaBand";
import usePageMeta from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta("", "EDITVERSE is a premium creative digital agency for AI UGC ads, video editing, product commercials and brand content. We Create. You Grow.");
  return (
    <>
      <Hero />
      <ServicesSection />
      <WorkSection preview />
      <ProcessSection />
      <AboutSection />
      <CtaBand />
    </>
  );
}
