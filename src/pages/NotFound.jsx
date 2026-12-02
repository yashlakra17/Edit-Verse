import Button from "../components/Button";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page Not Found", "The page you are looking for does not exist.");
  return (
    <section className="container" style={{ textAlign: "center", padding: "120px 0" }}>
      <h1 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(3rem, 9vw, 6rem)" }}>
        <span className="gradient-text">404</span>
      </h1>
      <p style={{ color: "var(--muted)", margin: "16px 0 32px" }}>This page doesn't exist. Head back to the homepage.</p>
      <Button to="/">Back to Home</Button>
    </section>
  );
}
