import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, { authHeaders, errorMessage } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import { CAREER_PATHS } from "../../data/careerPaths";
import FormField from "../../components/FormField";

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block text-left text-sm">
      <span className="mb-1 block text-gray-700">{label}</span>
      <select
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        value={value}
        onChange={onChange}
      >
        <option value="">not set</option>
        {options.map(([id, text]) => (
          <option key={id} value={id}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function CourseForm() {
  const { courseId } = useParams();
  const isEdit = Boolean(courseId);
  const [form, setForm] = useState({
    title: "", description: "", price: "", imageURL: "",
    category: "", level: "", durationHours: "", language: "English", topics: "", outcomes: "",
  });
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
          category: course.category || "",
          level: course.level || "",
          durationHours: course.durationHours ?? "",
          language: course.language || "",
          topics: (course.topics || []).join(", "),
          outcomes: (course.outcomes || []).join("\n"),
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
    const list = (text, separator) => text.split(separator).map((s) => s.trim()).filter(Boolean);
    const payload = {
      ...form,
      price: form.price === "" ? null : Number(form.price),
      durationHours: form.durationHours === "" ? null : Number(form.durationHours),
      topics: list(form.topics, ","),
      outcomes: list(form.outcomes, "\n"),
    };
    try {
      if (isEdit) {
        await api.put("/admin/course", { ...payload, courseID: courseId }, authHeaders(token));
      } else {
        await api.post("/admin/course", payload, authHeaders(token));
      }
      navigate("/admin");
    } catch (e) {
      setError(errorMessage(e, "Could not save course. Please try again."));
    }
  }

  return (
    <div className="mx-auto max-w-lg px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">{isEdit ? "Edit course" : "New course"}</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <FormField label="Title" required value={form.title} onChange={update("title")} />
        <FormField label="Description" textarea value={form.description} onChange={update("description")} />
        <FormField label="Price" type="number" min="0" step="any" required value={form.price} onChange={update("price")} />
        <FormField label="Image URL" value={form.imageURL} onChange={update("imageURL")} />
        <SelectField
          label="Category"
          value={form.category}
          onChange={update("category")}
          options={CAREER_PATHS.map((p) => [p.id, p.label])}
        />
        <SelectField
          label="Level"
          value={form.level}
          onChange={update("level")}
          options={["Beginner", "Intermediate", "Advanced"].map((l) => [l, l])}
        />
        <FormField label="Duration (hours)" type="number" min="0" step="any" value={form.durationHours} onChange={update("durationHours")} />
        <FormField label="Language" value={form.language} onChange={update("language")} />
        <FormField label="Topics (separate with commas)" value={form.topics} onChange={update("topics")} />
        <FormField label="What you'll learn (one per line)" textarea value={form.outcomes} onChange={update("outcomes")} />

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
