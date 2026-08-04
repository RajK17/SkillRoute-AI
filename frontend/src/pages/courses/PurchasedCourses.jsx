import { useEffect, useState } from "react";
import api, { authHeaders } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/Card";

export default function PurchasedCourses() {
  const [purchases, setPurchases] = useState([]);
  const [courses, setCourses] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    Promise.all([
      api.get("/user/purchases", authHeaders(token)),
      api.get("/course/preview"),
    ]).then(([purchasesRes, coursesRes]) => {
      setPurchases(purchasesRes.data.purchases || []);
      setCourses(coursesRes.data.courses || []);
    });
  }, [token]);

  // Backend doesn't populate courseID on purchases yet, so cross-reference
  // the raw courseID against the course preview list to display titles.
  function courseFor(purchase) {
    const id = Array.isArray(purchase.courseID) ? purchase.courseID[0] : purchase.courseID;
    return courses.find((c) => c._id === id);
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">My purchased courses</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {purchases.map((p) => {
          const course = courseFor(p);
          return (
            <Card key={p._id} className="text-left">
              <p className="text-sm font-medium">{course?.title || "Course"}</p>
              {course?.description && (
                <p className="text-xs text-gray-600">{course.description}</p>
              )}
            </Card>
          );
        })}
        {purchases.length === 0 && (
          <p className="text-sm text-gray-500">You haven't purchased any courses yet.</p>
        )}
      </div>
    </div>
  );
}
