import { Link, Navigate } from "react-router-dom";
import { useRoadmap } from "../context/RoadmapContext";
import Card from "../components/Card";

export default function RoadmapView() {
  const { roadmap } = useRoadmap();

  if (!roadmap) return <Navigate to="/onboarding/path" replace />;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">Your roadmap</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {roadmap.weeks.map((week) => (
          <Card key={week.id} className="flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <div className="text-left">
                <p className="text-xs font-semibold text-gray-500">week-{week.week}</p>
                <p className="text-sm font-medium">topics: {week.title}</p>
                <ul className="mt-1 space-y-0.5 text-xs text-gray-600">
                  {week.subtopics.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <span
                className={`h-8 w-8 shrink-0 rounded-full border text-center text-xs leading-8 ${
                  week.done ? "border-green-600 bg-green-600 text-white" : "border-gray-300 text-gray-400"
                }`}
              >
                {week.done ? "✓" : ""}
              </span>
            </div>
            <Link
              to={`/roadmap/topic/${week.id}`}
              className="mt-2 self-start rounded-full border border-gray-300 px-3 py-1 text-xs"
            >
              Open topic →
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
