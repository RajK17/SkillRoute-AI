import { careerPathLabel } from "../data/careerPaths";

// Category, level, duration, language, instructor and topics, skipping whatever isn't set.
export default function CourseMeta({ course }) {
  const instructor = [course.creatorID?.FirstName, course.creatorID?.LastName].filter(Boolean).join(" ");
  const facts = [
    course.category && careerPathLabel(course.category),
    course.level,
    course.durationHours && `${course.durationHours} hours`,
    course.language,
  ].filter(Boolean);

  return (
    <div className="mb-3 text-left text-xs text-gray-600">
      {facts.length > 0 && <p>{facts.join(" · ")}</p>}
      {instructor && <p className="mt-1">By {instructor}</p>}
      {course.topics?.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {course.topics.map((t) => (
            <span key={t} className="rounded-full bg-gray-100 px-2 py-0.5">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
