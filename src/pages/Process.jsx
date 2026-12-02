import ProcessSection from "../sections/ProcessSection";
import CtaBand from "../sections/CtaBand";
import usePageMeta from "../hooks/usePageMeta";

export default function Process() {
  usePageMeta("Our Process", "Our five-step creative process: discovery, strategy, production, editing and final delivery.");
  return (
    <>
      <div style={{ height: 30 }} />
      <ProcessSection heading="h1" />
      <CtaBand />
    </>
  );
}
