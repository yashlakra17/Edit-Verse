import { useEffect } from "react";

// Sets the page title + meta description for SEO, and scrolls to top on page change.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | EDITVERSE` : "EDITVERSE | We Create. You Grow.";
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute("content", description);
    window.scrollTo(0, 0);
  }, [title, description]);
}
