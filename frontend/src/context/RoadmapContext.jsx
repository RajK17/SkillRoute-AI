import { createContext, useCallback, useContext, useEffect, useState } from "react";
import api, { authHeaders, errorMessage } from "../lib/api";
import { useAuth } from "./AuthContext";

const RoadmapContext = createContext(null);

function withItem(roadmap, weekId, itemKey, done) {
  return {
    ...roadmap,
    weeks: roadmap.weeks.map((w) =>
      w._id !== weekId
        ? w
        : { ...w, checklist: w.checklist.map((i) => (i.key === itemKey ? { ...i, done } : i)) }
    ),
  };
}

export function isWeekDone(week) {
  return week.checklist.length > 0 && week.checklist.every((i) => i.done);
}

function Provider({ token, enabled, children }) {
  const [options, setOptions] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/roadmap", authHeaders(token));
      setOptions(res.data.options);
      setRoadmap(res.data.roadmap);
    } catch (e) {
      setError(errorMessage(e, "Could not load your roadmap."));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (enabled) load();
  }, [enabled, load]);

  async function saveOptions(newOptions) {
    const res = await api.put("/roadmap/options", newOptions, authHeaders(token));
    setOptions(res.data.options);
  }

  async function generateRoadmap() {
    const res = await api.post("/roadmap/generate", {}, authHeaders(token));
    setRoadmap(res.data.roadmap);
  }

  // Updates the screen straight away and undoes it if saving fails.
  async function toggleChecklistItem(weekId, itemKey, done) {
    setError("");
    setRoadmap((prev) => prev && withItem(prev, weekId, itemKey, done));
    try {
      await api.patch("/roadmap/progress", { weekId, itemKey, done }, authHeaders(token));
    } catch (e) {
      setRoadmap((prev) => prev && withItem(prev, weekId, itemKey, !done));
      setError(errorMessage(e, "Could not save your progress."));
    }
  }

  return (
    <RoadmapContext.Provider
      value={{ options, roadmap, loading, error, reload: load, saveOptions, generateRoadmap, toggleChecklistItem }}
    >
      {children}
    </RoadmapContext.Provider>
  );
}

// Keyed by token, so signing out or switching accounts drops the old data.
export function RoadmapProvider({ children }) {
  const { token, role } = useAuth();
  return (
    <Provider key={token ?? "guest"} token={token} enabled={Boolean(token) && role === "user"}>
      {children}
    </Provider>
  );
}

export function useRoadmap() {
  const ctx = useContext(RoadmapContext);
  if (!ctx) throw new Error("useRoadmap must be used within RoadmapProvider");
  return ctx;
}
