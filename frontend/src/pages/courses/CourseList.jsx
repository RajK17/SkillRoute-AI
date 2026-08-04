import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import Card from "../../components/Card";

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/course/preview")
      .then((res) => setCourses(res.data.courses || []))
      .catch(() => setError("Could not load courses."));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">Courses</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {courses.map((c) => (
          <Card key={c._id} className="text-left">
            {c.imageURL && (
              <img src={c.imageURL} alt={c.title} className="mb-2 h-32 w-full rounded-md object-cover" />
            )}
            <p className="text-sm font-medium">{c.title}</p>
            <p className="mb-2 text-xs text-gray-600">{c.description}</p>
            <p className="mb-2 text-sm font-semibold">${c.price}</p>
            <Link
              to={`/courses/${c._id}`}
              className="inline-block rounded-full border border-gray-300 px-3 py-1 text-xs"
            >
              View details
            </Link>
          </Card>
        ))}
        {!error && courses.length === 0 && (
          <p className="text-sm text-gray-500">No courses available yet.</p>
        )}
      </div>
    </div>
  );
}
