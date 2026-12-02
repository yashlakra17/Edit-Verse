import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Work from "./pages/Work";
import Process from "./pages/Process";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const wrap = (el) => <PageTransition>{el}</PageTransition>;

export default function App() {
  const location = useLocation();
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={wrap(<Home />)} />
          <Route path="/services" element={wrap(<Services />)} />
          <Route path="/work" element={wrap(<Work />)} />
          <Route path="/process" element={wrap(<Process />)} />
          <Route path="/about" element={wrap(<About />)} />
          <Route path="/contact" element={wrap(<Contact />)} />
          <Route path="*" element={wrap(<NotFound />)} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
