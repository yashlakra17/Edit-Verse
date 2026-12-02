import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../config/siteConfig";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  useEffect(() => { setOpen(false); }, [location.pathname]);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""} ${open ? "navbar-open" : ""}`}>
      <div className="container navbar-inner">
        <Link to="/" className="logo" aria-label="EDITVERSE home">
          <span className="logo-mark"><Sparkles size={18} /></span>
          <span>EDIT<span className="gradient-text">VERSE</span></span>
        </Link>

        <nav aria-label="Main navigation" className="nav-desktop">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="nav-cta nav-cta-desktop">Start a Project</Link>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile navigation" className="nav-mobile glass" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end className={({ isActive }) => (isActive ? "nav-mobile-link active" : "nav-mobile-link")}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="nav-cta nav-cta-mobile">Start a Project</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
