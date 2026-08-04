import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRoadmap } from "../../context/RoadmapContext";
import FormField from "../../components/FormField";

const FIELDS = [
  { key: "currentEducation", label: "Current Education" },
  { key: "currentSkills", label: "Current Skills" },
  { key: "programmingLanguages", label: "Programming Languages" },
  { key: "projects", label: "Projects" },
  { key: "experience", label: "Experience" },
  { key: "careerGoal", label: "Career Goal" },
  { key: "preferredTimeline", label: "Preferred Timeline" },
  { key: "dailyStudyHours", label: "Daily Study Hours" },
];

export default function ProfileForm() {
  const { careerPathId, generateRoadmap } = useRoadmap();
  const [form, setForm] = useState(
    Object.fromEntries(FIELDS.map((f) => [f.key, ""]))
  );
  const navigate = useNavigate();

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    generateRoadmap(careerPathId || "data-science", form);
    navigate("/roadmap");
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">Tell us about yourself</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {FIELDS.map((f) => (
          <FormField key={f.key} label={f.label} value={form[f.key]} onChange={update(f.key)} />
        ))}
        <button
          type="submit"
          className="mt-4 w-full rounded-md bg-black py-2 text-sm font-medium text-white"
        >
          Generate my roadmap
        </button>
      </form>
    </div>
  );
}
