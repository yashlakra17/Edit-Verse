import WorkSection from "../sections/WorkSection";
import CtaBand from "../sections/CtaBand";
import usePageMeta from "../hooks/usePageMeta";

export default function Work() {
  usePageMeta("Our Work", "Browse demo projects across UGC ads, product commercials, social media content, video editing and brand campaigns.");
  return (
    <>
      <div style={{ height: 30 }} />
      <WorkSection heading="h1" />
      <CtaBand />
    </>
  );
}
