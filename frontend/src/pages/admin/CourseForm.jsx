import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, { authHeaders } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import FormField from "../../components/FormField";

export default function CourseForm() {
  const { courseId } = useParams();
  const isEdit = Boolean(courseId);
  const [form, setForm] = useState({ title: "", description: "", price: "", imageURL: "" });
  const [error, setError] = useState("");
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isEdit) return;
    api.get("/admin/course/bulk", authHeaders(token)).then((res) => {
      const course = (res.data.courses || []).find((c) => c._id === courseId);
      if (course) {
        setForm({
          title: course.title || "",
          description: course.description || "",
          price: course.price ?? "",
          imageURL: course.imageURL || "",
        });
      }
    });
  }, [isEdit, courseId, token]);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const payload = { ...form, price: Number(form.price) };
    try {
      if (isEdit) {
        await api.put("/admin/course", { ...payload, courseID: courseId }, authHeaders(token));
      } else {
        await api.post("/admin/course", payload, authHeaders(token));
      }
      navigate("/admin");
    } catch {
      setError("Could not save course. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-lg px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">{isEdit ? "Edit course" : "New course"}</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <FormField label="Title" value={form.title} onChange={update("title")} />
        <FormField label="Description" textarea value={form.description} onChange={update("description")} />
        <FormField label="Price" type="number" value={form.price} onChange={update("price")} />
        <FormField label="Image URL" value={form.imageURL} onChange={update("imageURL")} />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-md bg-black py-2 text-sm font-medium text-white"
        >
          {isEdit ? "Save changes" : "Create course"}
        </button>
      </form>
    </div>
  );
}
