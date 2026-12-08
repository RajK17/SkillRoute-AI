import { useLocation } from "react-router-dom";
import PageMeta from "./PageMeta";

const PAGES = [
  [/^\/$/, ""],
  [/^\/signin$/, "Sign in"],
  [/^\/onboarding\/path$/, "Choose your path"],
  [/^\/onboarding\/profile$/, "Tell us about yourself"],
  [/^\/roadmap/, "Your roadmap"],
  [/^\/courses$/, "Courses", "Browse courses in data science, analytics, cloud and AI engineering."],
  [/^\/courses\//, "Course"], // replaced by the course's own title once it loads
  [/^\/purchases$/, "My courses"],
  [/^\/profile$/, "Profile"],
  [/^\/admin/, "Admin"],
];

export default function RouteMeta() {
  const { pathname } = useLocation();
  const [, title, description] = PAGES.find(([pattern]) => pattern.test(pathname)) ?? [null, "Page not found"];
  return <PageMeta key={pathname} title={title} description={description} />;
}
