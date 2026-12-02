import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { processSteps } from "../data/projects";

export default function ProcessSection({ heading = "h2" }) {
  return (
    <section className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading id="process-title" as={heading} center title="How we" accent="work with you" text="A clear five-step process from first call to final files." />
        <ol className="timeline">
          {processSteps.map((s, i) => (
            <motion.li key={s.title} className="timeline-item" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: 0.05 }}>
              <span className="timeline-num" aria-hidden="true">{i + 1}</span>
              <div className="timeline-card glass">
                <h3><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
