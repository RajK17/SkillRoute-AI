import { useEffect, useState } from "react";
import api, { authHeaders, errorMessage } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import CourseImage from "../../components/CourseImage";
import CourseMeta from "../../components/CourseMeta";
import Card from "../../components/Card";

export default function PurchasedCourses() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const { token } = useAuth();

  useEffect(() => {
    api
      .get("/user/purchases", authHeaders(token))
      .then((res) => {
        // Older data can hold the same course twice; show it once.
        const owned = res.data.purchases.flatMap((p) => p.courseID);
        setCourses([...new Map(owned.map((c) => [c._id, c])).values()]);
      })
      .catch((e) => setError(errorMessage(e, "Could not load your courses.")));
  }, [token]);

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">My purchased courses</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {courses.map((course) => (
          <Card key={course._id} className="text-left">
            <CourseImage course={course} />
            <p className="text-sm font-medium">{course.title}</p>
            {course.description && <p className="text-xs text-gray-600">{course.description}</p>}
            <CourseMeta course={course} />
          </Card>
        ))}
        {!error && courses.length === 0 && (
          <p className="text-sm text-gray-500">You haven't purchased any courses yet.</p>
        )}
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
