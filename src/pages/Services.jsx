import ServicesSection from "../sections/ServicesSection";
import CtaBand from "../sections/CtaBand";
import usePageMeta from "../hooks/usePageMeta";

export default function Services() {
  usePageMeta("Services", "AI UGC video ads, video editing, product commercials, reels, brand videos, ad campaigns, YouTube editing and thumbnail design from EDITVERSE.");
  return (
    <>
      <div style={{ height: 30 }} />
      <ServicesSection heading="h1" />
      <CtaBand />
    </>
  );
}
