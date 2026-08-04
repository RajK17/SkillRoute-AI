import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, { authHeaders } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/Card";

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [message, setMessage] = useState("");
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/course/preview").then((res) => {
      const found = (res.data.courses || []).find((c) => c._id === courseId);
      setCourse(found || null);
    });
  }, [courseId]);

  async function handlePurchase() {
    if (!token) return navigate("/signin");
    try {
      await api.post("/course/purchase", { courseID: courseId }, authHeaders(token));
      setMessage("Purchased successfully!");
    } catch {
      setMessage("Purchase failed. Please try again.");
    }
  }

  if (!course) return <div className="px-6 py-10 text-sm text-gray-500">Loading...</div>;

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <Card className="text-left">
        {course.imageURL && (
          <img src={course.imageURL} alt={course.title} className="mb-3 h-48 w-full rounded-md object-cover" />
        )}
        <h1 className="mb-2 text-lg font-semibold">{course.title}</h1>
        <p className="mb-3 text-sm text-gray-600">{course.description}</p>
        <p className="mb-4 text-lg font-semibold">${course.price}</p>
        <button
          onClick={handlePurchase}
          className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Buy course
        </button>
        {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}
      </Card>
    </div>
  );
}
