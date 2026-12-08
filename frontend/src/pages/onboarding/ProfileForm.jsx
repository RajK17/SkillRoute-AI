import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useRoadmap } from "../../context/RoadmapContext";
import { CAREER_PATHS, careerPathLabel } from "../../data/careerPaths";
import { ROADMAP_FIELDS } from "../../data/roadmapFields";
import { errorMessage } from "../../lib/api";
import FormField from "../../components/FormField";
import RoadmapStatus from "../../components/RoadmapStatus";

export default function ProfileForm() {
  const { options, roadmap, loading, error } = useRoadmap();
  const [params] = useSearchParams();

  if (loading || (error && !options && !roadmap)) return <RoadmapStatus />;

  const pathId = params.get("path") || options?.careerPathId;
  if (!CAREER_PATHS.some((p) => p.id === pathId)) return <Navigate to="/onboarding/path" replace />;

  return <OptionsForm pathId={pathId} />;
}

function OptionsForm({ pathId }) {
  const { options, roadmap, saveOptions, generateRoadmap } = useRoadmap();
  const [form, setForm] = useState(() =>
    Object.fromEntries(ROADMAP_FIELDS.map((f) => [f.key, options?.[f.key] ?? ""]))
  );
  const [busy, setBusy] = useState(""); // "", "save" or "generate"
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(action) {
    setBusy(action);
    setError("");
    setMessage("");
    let saved = false;
    try {
      await saveOptions({ careerPathId: pathId, ...form });
      saved = true;
      if (action === "generate") {
        await generateRoadmap();
        navigate("/roadmap");
        return;
      }
      setMessage("Saved.");
    } catch (e) {
      const reason = errorMessage(e, "Could not reach the server. Please try again.");
      setError(saved ? `Your answers are saved, but: ${reason}` : reason);
    }
    setBusy("");
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <h1 className="text-lg font-semibold">Tell us about yourself</h1>
      <p className="mb-6 text-sm text-gray-600">
        Path: {careerPathLabel(pathId)} ·{" "}
        <Link to="/onboarding/path" className="underline">
          change
        </Link>
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit("generate");
        }}
      >
        <fieldset disabled={Boolean(busy)} className="space-y-3">
          {ROADMAP_FIELDS.map((f) => (
            <FormField
              key={f.key}
              label={f.label}
              placeholder={f.placeholder}
              required={f.required}
              maxLength={1000}
              value={form[f.key]}
              onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
            />
          ))}

          {roadmap && (
            <p className="text-xs text-gray-500">
              Generating again replaces your current roadmap and its progress.
            </p>
          )}
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          {message && <p role="status" className="text-sm text-green-700">{message}</p>}

          <button
            type="submit"
            className="mt-4 w-full rounded-md bg-black py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            {busy === "generate" ? "Building your roadmap, this can take a minute..." : "Generate my roadmap"}
          </button>
          <button
            type="button"
            onClick={() => submit("save")}
            className="w-full rounded-md border border-gray-300 py-2 text-sm disabled:opacity-60"
          >
            {busy === "save" ? "Saving..." : "Save answers only"}
          </button>
        </fieldset>
      </form>
    </div>
  );
}
