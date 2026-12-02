
import { Eye, Gem, Rocket } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const values = [
  {
    icon: Eye,
    title: "Creative storytelling",
    text: "We transform ideas into compelling visual experiences that capture attention, communicate value, and connect brands with their audiences.",
  },
  {
    icon: Gem,
    title: "Premium production",
    text: "From AI-powered visuals to professional editing, every detail is carefully crafted to deliver a polished and memorable brand experience.",
  },
  {
    icon: Rocket,
    title: "Focused on results",
    text: "We create platform-ready content designed to strengthen brand identity, engage audiences, and support business growth.",
  },
];

export default function AboutSection({ heading = "h2" }) {
  return (
    <section className="section about-section" aria-labelledby="about-title">
      <div className="container about-grid">

        <div className="about-text">
          <span className="about-label">
            <span className="about-label-dot" />
            ABOUT EDITVERSE
          </span>

          <SectionHeading
            id="about-title"
            as={heading}
            title="Where creativity meets"
            accent="visual innovation."
          />

          <p>
            EDITVERSE is a creative digital agency focused on helping
            businesses stand out through powerful visual communication.
            We partner with brands, startups, e-commerce businesses,
            and marketing teams to turn ideas into impactful content.
          </p>

          <p>
            From AI-powered UGC advertisements and product commercials
            to social media reels, YouTube edits, and complete creative
            campaigns, we combine creativity, technology, and storytelling
            to bring brands to life.
          </p>

          <div className="about-bottom">
            <span className="about-bottom-line" />
            <span>Creative thinking. Powerful visuals. Real impact.</span>
          </div>
        </div>

        <div className="about-values">
          {values.map(({ icon: Icon, title, text }, index) => (
            <div key={title} className="about-value glass">
              <div className="service-icon">
                <Icon size={24} aria-hidden="true" />
              </div>

              <div className="about-value-content">
                <span className="about-value-number">
                  0{index + 1}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
  