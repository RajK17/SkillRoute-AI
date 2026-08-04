import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useRoadmap } from "../context/RoadmapContext";
import Card from "../components/Card";
import DoneToggle from "../components/DoneToggle";

export default function TopicDetail() {
  const { topicId } = useParams();
  const { roadmap, toggleChecklistItem } = useRoadmap();
  const navigate = useNavigate();

  if (!roadmap) return <Navigate to="/onboarding/path" replace />;

  const index = roadmap.weeks.findIndex((w) => w.id === topicId);
  const topic = roadmap.weeks[index];
  if (!topic) return <Navigate to="/roadmap" replace />;

  const nextTopic = roadmap.weeks[index + 1];

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">{topic.title}</h1>
        {nextTopic && (
          <button
            onClick={() => navigate(`/roadmap/topic/${nextTopic.id}`)}
            className="rounded-full border border-gray-300 px-3 py-1 text-xs"
          >
            next →
          </button>
        )}
      </div>

      <Card className="flex flex-col gap-3">
        {topic.checklist.map((item, i) => (
          <div key={item.key} className="flex items-center justify-between border-b border-gray-100 pb-2 last:border-0">
            <span className="text-sm">
              {i + 1}. {item.label}
            </span>
            <DoneToggle
              done={item.done}
              onClick={() => toggleChecklistItem(topic.id, item.key)}
            />
          </div>
        ))}
      </Card>
    </div>
  );
}
