import { CAREER_PATHS } from "../data/careerPaths";

// Falls back to the category's photo when a course has no image or its link is broken.
export default function CourseImage({ course }) {
  const fallback = CAREER_PATHS.find((p) => p.id === course.category)?.image ?? "/images/hero.jpg";
  return (
    <img
      src={course.imageURL || fallback}
      alt={course.title}
      loading="lazy"
      onError={(e) => {
        if (!e.currentTarget.src.endsWith(fallback)) e.currentTarget.src = fallback;
      }}
      className="mb-3 aspect-video w-full rounded-md bg-gray-100 object-cover"
    />
  );
}
