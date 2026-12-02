
import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import Lightbox from "../components/Lightbox";
import Button from "../components/Button";
import { categories, projects } from "../data/projects";

export default function WorkSection({ preview = false, heading = "h2" }) {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const close = useCallback(() => setSelected(null), []);

  const visible = useMemo(() => {
    const list =
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active);

    return preview ? list.slice(0, 3) : list;
  }, [active, preview]);

  return (
    <section className="section work-section" aria-labelledby="work-title">
      <div className="container">

        <SectionHeading
          id="work-title"
          as={heading}
          title="Our"
          accent="work"
          text="Explore our creative portfolio, featuring AI-powered advertisements, product videos, reels and visual storytelling."
        />

        {!preview && (
          <div className="filters" role="group" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button
                key={c}
                className="filter-btn"
                aria-pressed={active === c}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="project-motion"
              >
                <ProjectCard
                  project={p}
                  onOpen={setSelected}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {preview && (
          <div className="more-link">
            <Button
              to="/work"
              variant="ghost"
              icon={<ArrowRight size={18} />}
            >
              See all projects
            </Button>
          </div>
        )}

      </div>

      <AnimatePresence>
        {selected && (
          <Lightbox project={selected} onClose={close} />
        )}
      </AnimatePresence>
    </section>
  );
}
