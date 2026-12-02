import AboutSection from "../sections/AboutSection";
import CtaBand from "../sections/CtaBand";
import usePageMeta from "../hooks/usePageMeta";

export default function About() {
  usePageMeta("About Us", "EDITVERSE is a creative digital agency helping businesses communicate through compelling visual content.");
  return (
    <>
      <div style={{ height: 30 }} />
      <AboutSection heading="h1" />
      <CtaBand />
    </>
  );
}
