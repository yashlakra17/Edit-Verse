import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

export default function ServicesSection({ heading = "h2" }) {
  return (
    <section className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title" as={heading} title="Creative services built to" accent="grow your brand" text="Everything you need to plan, make and publish video content that performs." />
        <div className="service-grid">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}>
              <ServiceCard {...s} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
