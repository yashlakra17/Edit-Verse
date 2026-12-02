import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { navLinks, siteConfig, whatsappLink, mailtoLink } from "../config/siteConfig";

export default function Footer() {
  const socials = [
    ["Instagram", siteConfig.instagram],
    ["YouTube", siteConfig.youtube],
    ["LinkedIn", siteConfig.linkedin],
  ].filter(([, url]) => url);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="logo" aria-label="EDITVERSE home">
              <span className="logo-mark"><Sparkles size={18} /></span>
              <span>EDIT<span className="gradient-text">VERSE</span></span>
            </Link>
            <p>{siteConfig.tagline} A creative digital agency for video ads, editing and brand content.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h4>Explore</h4>
            <ul>{navLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </nav>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href={mailtoLink()}>{siteConfig.email}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp us</a></li>
              {socials.map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noreferrer">{name}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} EDITVERSE. All rights reserved.</span>
          <span>Portfolio projects shown are demo samples.</span>
        </div>
      </div>
    </footer>
  );
}
