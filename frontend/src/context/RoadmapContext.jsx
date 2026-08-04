import { createContext, useContext, useState } from "react";
import { generateMockRoadmap } from "../data/mockRoadmap";

const RoadmapContext = createContext(null);

export function RoadmapProvider({ children }) {
  const [careerPathId, setCareerPathId] = useState(null);
  const [roadmap, setRoadmap] = useState(null);

  function generateRoadmap(pathId, formData) {
    const generated = generateMockRoadmap(pathId, formData);
    setCareerPathId(pathId);
    setRoadmap(generated);
    return generated;
  }

  function toggleChecklistItem(weekTopicId, itemKey) {
    setRoadmap((prev) => {
      if (!prev) return prev;
      const weeks = prev.weeks.map((w) => {
        if (w.id !== weekTopicId) return w;
        const checklist = w.checklist.map((item) =>
          item.key === itemKey ? { ...item, done: !item.done } : item
        );
        return { ...w, checklist, done: checklist.every((i) => i.done) };
      });
      return { ...prev, weeks };
    });
  }

  return (
    <RoadmapContext.Provider
      value={{ careerPathId, setCareerPathId, roadmap, generateRoadmap, toggleChecklistItem }}
    >
      {children}
    </RoadmapContext.Provider>
  );
}

export function useRoadmap() {
  const ctx = useContext(RoadmapContext);
  if (!ctx) throw new Error("useRoadmap must be used within RoadmapProvider");
  return ctx;
}
