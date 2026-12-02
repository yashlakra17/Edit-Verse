// Edit these values to update contact details across the whole website.
export const siteConfig = {
  brand: "EDITVERSE",
  tagline: "We Create. You Grow.",
  email: "editverse151@gmail.com", // <-- change to your real email
  whatsappNumber: "+919220109297", // <-- country code + number, digits only
  whatsappMessage: "Hi EDITVERSE, I'd like to discuss a project.",
  instagram: "", // optional: full URL, leave empty to hide
  youtube: "", // optional: full URL, leave empty to hide
  linkedin: "", // optional: full URL, leave empty to hide
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Our Work", to: "/work" },
  { label: "Process", to: "/process" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const whatsappLink = (text = siteConfig.whatsappMessage) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const mailtoLink = (subject = "Project inquiry", body = "") =>
  `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
