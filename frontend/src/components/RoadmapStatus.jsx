import { useRoadmap } from "../context/RoadmapContext";

// Shown while the saved roadmap loads, or when loading fails.
export default function RoadmapStatus() {
  const { loading, error, reload } = useRoadmap();
  return (
    <div className="px-6 py-10 text-center text-sm text-gray-500">
      {loading ? (
        "Loading..."
      ) : (
        <>
          <p className="mb-3 text-red-600">{error}</p>
          <button onClick={reload} className="rounded-full border border-gray-300 px-4 py-1">
            Try again
          </button>
        </>
      )}
    </div>
  );
}
