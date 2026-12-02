import ContactSection from "../sections/ContactSection";
import CtaBand from "../sections/CtaBand";
import usePageMeta from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta("Contact", "Start a project with EDITVERSE. Send an inquiry, chat on WhatsApp or email us.");
  return (
    <>
      <div style={{ height: 30 }} />
      <ContactSection heading="h1" />
      
    </>
  );
}
