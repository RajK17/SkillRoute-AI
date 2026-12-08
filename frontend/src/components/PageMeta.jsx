import { useEffect } from "react";

const DEFAULT_DESCRIPTION =
  "Get a personalized, week-by-week learning roadmap to your next tech career, with courses and an AI mentor.";

// Sets the browser tab title and the page description.
export default function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | Skillroute` : "Skillroute";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description || DEFAULT_DESCRIPTION);
  }, [title, description]);
  return null;
}
