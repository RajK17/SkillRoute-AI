import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CAREER_PATHS, searchCareerPaths } from "../../data/careerPaths";
import SearchBox from "../../components/SearchBox";

export default function PathPicker() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const searching = query.trim() !== "";
  const results = searchCareerPaths(query);
  const cards = searching ? results : CAREER_PATHS.filter((p) => p.trending);

  function choosePath(id) {
    navigate(`/onboarding/profile?path=${id}`);
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <div className="mb-6">
        <SearchBox
          label="Search career paths"
          placeholder="Search a career or skill, e.g. SQL, Docker, LLM"
          value={query}
          onChange={setQuery}
          results={results}
          onSelect={(p) => choosePath(p.id)}
        />
      </div>

      <label className="mb-6 flex items-center gap-3">
        <span className="text-sm text-gray-600">create your path:</span>
        <select
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
          value=""
          onChange={(e) => e.target.value && choosePath(e.target.value)}
        >
          <option value="">select</option>
          {CAREER_PATHS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </label>

      <h2 className="mb-3 text-sm font-medium text-gray-600">{searching ? "results:" : "trending:"}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((p) => (
          <button
            key={p.id}
            onClick={() => choosePath(p.id)}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 text-left text-sm font-medium hover:border-black"
          >
            <img src={p.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />
            <span className="p-3">
              {p.label}
              <span className="mt-1 block text-xs font-normal text-gray-600">{p.description}</span>
              <span className="mt-2 block text-xs font-normal text-gray-500">{p.keywords.slice(0, 3).join(", ")}</span>
            </span>
          </button>
        ))}
      </div>
      {cards.length === 0 && (
        <p className="text-sm text-gray-500">
          Nothing matches "{query.trim()}".{" "}
          <button className="underline" onClick={() => setQuery("")}>
            Clear search
          </button>
        </p>
      )}
    </div>
  );
}
