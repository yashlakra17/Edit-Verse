
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import Button from "../components/Button";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <motion.div
          className="orb orb-1"
          animate={{
            x: [0, 45, -20, 0],
            y: [0, -35, 25, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="orb orb-2"
          animate={{
            x: [0, -40, 20, 0],
            y: [0, 30, -35, 0],
            scale: [1, 0.92, 1.12, 1],
          }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="orb orb-3"
          animate={{
            x: [0, 30, -35, 0],
            y: [0, -25, 30, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="hero-grid" />
        <div className="hero-vignette" />
      </div>

      <motion.div
        className="container hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          className="hero-badge glass"
          variants={revealVariants}
          whileHover={{ scale: 1.06, y: -3 }}
        >
          <motion.span
            className="badge-dot"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.55, 1],
              boxShadow: [
                "0 0 8px var(--neon)",
                "0 0 22px var(--neon)",
                "0 0 8px var(--neon)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <Sparkles size={15} />
          Creative Digital Agency
        </motion.span>

        <motion.h1
          className="hero-title"
          variants={revealVariants}
        >
          <motion.span
            className="hero-title-line"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            We Create.
          </motion.span>

          <br />

          <motion.span
            className="gradient-text hero-gradient-text"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            You Grow.
          </motion.span>
        </motion.h1>

        <motion.p
          className="hero-text"
          variants={revealVariants}
        >
          EDITVERSE makes scroll-stopping video ads, product commercials and
          brand content that helps ambitious businesses stand out, connect
          with their audience and turn attention into growth.
        </motion.p>

        <motion.div
          className="hero-actions"
          variants={revealVariants}
        >
          <motion.div whileHover={{ scale: 1.06, y: -5 }} whileTap={{ scale: 0.96 }}>
            <Button to="/work" icon={<Play size={18} />}>
              Explore Our Work
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.06, y: -5 }} whileTap={{ scale: 0.96 }}>
            <Button to="/contact" variant="ghost" icon={<ArrowRight size={18} />}>
              Start a Project
            </Button>
          </motion.div>
        </motion.div>

        <motion.ul
          className="hero-tags"
          variants={containerVariants}
          aria-label="What we do"
        >
          {["AI UGC Ads", "Video Editing", "Product Commercials", "Social Reels"].map(
            (tag, index) => (
              <motion.li
                key={tag}
                className="glass"
                variants={tagVariants}
                whileHover={{
                  y: -7,
                  scale: 1.08,
                  borderColor: "rgba(167, 139, 250, 0.8)",
                  boxShadow: "0 8px 30px rgba(139, 92, 246, 0.25)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {tag}
              </motion.li>
            )
          )}
        </motion.ul>
      </motion.div>
    </section>
  );
}
