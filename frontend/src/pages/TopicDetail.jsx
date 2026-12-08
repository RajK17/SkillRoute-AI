import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useRoadmap } from "../context/RoadmapContext";
import Card from "../components/Card";
import DoneToggle from "../components/DoneToggle";
import RoadmapStatus from "../components/RoadmapStatus";

export default function TopicDetail() {
  const { topicId } = useParams();
  const { roadmap, loading, error, toggleChecklistItem } = useRoadmap();
  const navigate = useNavigate();

  if (loading || (error && !roadmap)) return <RoadmapStatus />;
  if (!roadmap) return <Navigate to="/roadmap" replace />;

  const index = roadmap.weeks.findIndex((w) => w._id === topicId);
  const topic = roadmap.weeks[index];
  if (!topic) return <Navigate to="/roadmap" replace />;

  const nextTopic = roadmap.weeks[index + 1];

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <Link to="/roadmap" className="text-xs text-gray-500 hover:text-black">
            ← Roadmap
          </Link>
          <h1 className="text-lg font-semibold">
            Week {topic.week}: {topic.title}
          </h1>
          <p className="text-sm text-gray-600">{topic.goal}</p>
        </div>
        {nextTopic && (
          <button
            onClick={() => navigate(`/roadmap/topic/${nextTopic._id}`)}
            className="shrink-0 rounded-full border border-gray-300 px-3 py-1 text-xs"
          >
            next →
          </button>
        )}
      </div>

      {error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}

      <Card className="flex flex-col gap-3">
        {topic.checklist.map((item, i) => (
          <div key={item.key} className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
            <div className="text-left text-sm">
              <p className="text-xs text-gray-500">
                {i + 1}. {item.label}
              </p>
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-gray-600">{item.detail}</p>
              {item.url && (
                <a href={item.url} target="_blank" rel="noreferrer" className="text-xs underline">
                  Find it →
                </a>
              )}
            </div>
            <DoneToggle
              done={item.done}
              onClick={() => toggleChecklistItem(topic._id, item.key, !item.done)}
            />
          </div>
        ))}
      </Card>
    </div>
  );
}
