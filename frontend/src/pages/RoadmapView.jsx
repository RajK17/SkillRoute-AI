import { Link, Navigate } from "react-router-dom";
import { isWeekDone, useRoadmap } from "../context/RoadmapContext";
import { careerPathLabel } from "../data/careerPaths";
import { ROADMAP_FIELDS } from "../data/roadmapFields";
import Card from "../components/Card";
import RoadmapStatus from "../components/RoadmapStatus";

function Skills({ title, skills, className }) {
  if (skills.length === 0) return null;
  return (
    <div className="mt-4">
      <p className="mb-1 text-xs font-semibold text-gray-500">{title}</p>
      <div className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <span key={s} className={`rounded-full px-3 py-1 text-xs ${className}`}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function RoadmapView() {
  const { options, roadmap, loading, error } = useRoadmap();

  if (loading || (error && !options && !roadmap)) return <RoadmapStatus />;
  if (!options && !roadmap) return <Navigate to="/onboarding/path" replace />;

  const items = roadmap ? roadmap.weeks.flatMap((w) => w.checklist) : [];
  const percent = items.length ? Math.round((items.filter((i) => i.done).length / items.length) * 100) : 0;
  const outdated =
    roadmap?.basedOn &&
    options &&
    ["careerPathId", ...ROADMAP_FIELDS.map((f) => f.key)].some(
      (key) => (roadmap.basedOn[key] ?? "") !== (options[key] ?? "")
    );
  const answers = ROADMAP_FIELDS.filter((f) => options?.[f.key]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">Your personalized roadmap</h1>

      {options && (
        <Card className="mb-6 text-left">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold">Your answers</h2>
            <Link to="/onboarding/profile" className="rounded-full border border-gray-300 px-3 py-1 text-xs">
              Edit my answers
            </Link>
          </div>
          <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-gray-500">Career path</dt>
              <dd>{careerPathLabel(options.careerPathId)}</dd>
            </div>
            {answers.map((f) => (
              <div key={f.key}>
                <dt className="text-xs text-gray-500">{f.label}</dt>
                <dd className="break-words">{options[f.key]}</dd>
              </div>
            ))}
          </dl>
        </Card>
      )}

      {!roadmap && (
        <p className="text-sm text-gray-600">
          Your answers are saved.{" "}
          <Link to="/onboarding/profile" className="underline">
            Generate your roadmap
          </Link>{" "}
          when you're ready.
        </p>
      )}

      {outdated && (
        <p role="status" className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          Your answers changed after this roadmap was made.{" "}
          <Link to="/onboarding/profile" className="underline">
            Generate it again
          </Link>{" "}
          to match them.
        </p>
      )}

      {roadmap && (
        <>
          <Card className="mb-6 text-left">
            <p className="text-sm text-gray-700">{roadmap.summary}</p>
            <Skills title="You already know" skills={roadmap.knownSkills} className="bg-green-50 text-green-800" />
            <Skills title="Skills to learn" skills={roadmap.missingSkills} className="bg-amber-50 text-amber-800" />
            <p className="mb-1 mt-4 text-xs text-gray-500">{careerPathLabel(roadmap.careerPathId)} · {percent}% complete</p>
            <div className="h-2 rounded-full bg-gray-100">
              <div className="h-2 rounded-full bg-green-600" style={{ width: `${percent}%` }} />
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {roadmap.weeks.map((week) => {
              const done = isWeekDone(week);
              return (
                <Card key={week._id} className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-left">
                      <p className="text-xs font-semibold text-gray-500">week-{week.week}</p>
                      <p className="text-sm font-medium">{week.title}</p>
                      <ul className="mt-1 space-y-0.5 text-xs text-gray-600">
                        {week.subtopics.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <span
                      className={`h-8 w-8 shrink-0 rounded-full border text-center text-xs leading-8 ${
                        done ? "border-green-600 bg-green-600 text-white" : "border-gray-300 text-gray-400"
                      }`}
                    >
                      {done ? "✓" : ""}
                    </span>
                  </div>
                  <Link
                    to={`/roadmap/topic/${week._id}`}
                    className="mt-auto self-start rounded-full border border-gray-300 px-3 py-1 text-xs"
                  >
                    Open topic →
                  </Link>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
