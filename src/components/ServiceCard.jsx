import { motion } from "framer-motion";

export default function ServiceCard({ icon: Icon, title, text }) {
  return (
    <motion.article className="service-card glass" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
      <div className="service-icon"><Icon size={26} aria-hidden="true" /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.article>
  );
}
