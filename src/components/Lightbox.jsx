import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { motion } from "framer-motion";

// Full-screen video preview. Closes with Esc, the X button, or a click on the backdrop.
export default function Lightbox({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button ref={closeRef} className="lightbox-close" onClick={onClose} aria-label="Close preview"><X /></button>
      <motion.div className="lightbox-box" initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 20 }} onClick={(e) => e.stopPropagation()}>
        <video src={project.video} controls autoPlay playsInline />
        <div className="lightbox-info">
          <span className="project-cat">{project.category} &middot; Demo project</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
