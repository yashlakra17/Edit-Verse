import { ArrowRight, Play } from "lucide-react";
import Button from "../components/Button";

export default function CtaBand() {
  return (
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="container">
        <div className="cta-band glass">
          <h2 className="section-title">Ready to <span className="gradient-text">grow</span> with better content?</h2>
          <p className="section-sub">Tell us about your brand and goals. We'll reply with ideas and next steps.</p>
          <div className="hero-actions">
            <Button to="/contact" icon={<ArrowRight size={18} />}>Start a Project</Button>
            <Button to="/work" variant="ghost" icon={<Play size={18} />}>Explore Our Work</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
