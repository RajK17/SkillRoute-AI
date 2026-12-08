import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { authHeaders } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import CourseImage from "../../components/CourseImage";
import CourseMeta from "../../components/CourseMeta";
import { formatPrice } from "../../lib/format";
import Card from "../../components/Card";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    api
      .get("/admin/course/bulk", authHeaders(token))
      .then((res) => setCourses(res.data.courses || []));
  }, [token]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Your courses</h1>
        <Link
          to="/admin/course/new"
          className="rounded-full border border-gray-300 px-4 py-1 text-sm"
        >
          + New course
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {courses.map((c) => (
          <Card key={c._id} className="text-left">
            <CourseImage course={c} />
            <p className="text-sm font-medium">{c.title}</p>
            <p className="mb-2 text-xs text-gray-600">{c.description}</p>
            <CourseMeta course={c} />
            <p className="mb-2 text-sm font-semibold">{formatPrice(c.price)}</p>
            <Link
              to={`/admin/course/${c._id}/edit`}
              className="inline-block rounded-full border border-gray-300 px-3 py-1 text-xs"
            >
              Edit
            </Link>
          </Card>
        ))}
        {courses.length === 0 && (
          <p className="text-sm text-gray-500">No courses created yet.</p>
        )}
      </div>
    </div>
  );
}
