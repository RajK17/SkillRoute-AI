import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, { authHeaders, errorMessage } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import CourseImage from "../../components/CourseImage";
import CourseMeta from "../../components/CourseMeta";
import PageMeta from "../../components/PageMeta";
import { formatPrice } from "../../lib/format";
import Card from "../../components/Card";

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState("");
  const { token, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/course/preview").then((res) => {
      const found = (res.data.courses || []).find((c) => c._id === courseId);
      setCourse(found || null);
      setLoadError(found ? "" : "Course not found.");
    }).catch((e) => setLoadError(errorMessage(e, "Could not load this course.")));
  }, [courseId]);

  async function handlePurchase() {
    if (!token) return navigate("/signin");
    try {
      await api.post("/course/purchase", { courseID: courseId }, authHeaders(token));
      setMessage("Purchased successfully!");
    } catch (e) {
      setMessage(errorMessage(e, "Purchase failed. Please try again."));
    }
  }

  if (loadError) return <div className="px-6 py-10 text-sm text-gray-500">{loadError}</div>;
  if (!course) return <div className="px-6 py-10 text-sm text-gray-500">Loading...</div>;

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <Card className="text-left">
        <PageMeta title={course.title} description={course.description} />
        <CourseImage course={course} />
        <h1 className="mb-2 text-lg font-semibold">{course.title}</h1>
        <p className="mb-3 text-sm text-gray-600">{course.description}</p>
        <CourseMeta course={course} />
        {course.outcomes?.length > 0 && (
          <div className="mb-4">
            <h2 className="mb-1 text-sm font-semibold">What you'll learn</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
              {course.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="mb-4 text-lg font-semibold">{formatPrice(course.price)}</p>
        {role !== "admin" && <button
          onClick={handlePurchase}
          className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Buy course
        </button>}
        {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}
      </Card>
    </div>
  );
}
