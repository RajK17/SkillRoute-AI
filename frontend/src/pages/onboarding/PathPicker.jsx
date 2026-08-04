import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CAREER_PATHS, TRENDING_PATHS } from "../../data/mockRoadmap";
import { useRoadmap } from "../../context/RoadmapContext";
import Card from "../../components/Card";

export default function PathPicker() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const { setCareerPathId } = useRoadmap();
  const navigate = useNavigate();

  function choosePath(id) {
    setCareerPathId(id);
    navigate("/onboarding/profile");
  }

  function handleSelectChange(e) {
    setSelected(e.target.value);
    if (e.target.value) choosePath(e.target.value);
  }

  const filtered = CAREER_PATHS.filter((p) =>
    p.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <div className="mb-6 flex gap-3">
        <input
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span className="text-sm text-gray-600">create your path:</span>
        <select
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
          value={selected}
          onChange={handleSelectChange}
        >
          <option value="">select</option>
          {filtered.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <h2 className="mb-3 text-sm font-medium text-gray-600">trending:</h2>
      <div className="grid grid-cols-3 gap-4">
        {TRENDING_PATHS.map((p) => (
          <Card
            key={p.id}
            className="cursor-pointer text-center hover:border-black"
          >
            <button
              onClick={() => choosePath(p.id)}
              className="h-24 w-full text-sm font-medium"
            >
              {p.label}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
