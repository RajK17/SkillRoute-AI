// Keep the ids in sync with lib/careerPaths.js on the backend.
export const CAREER_PATHS = [
  {
    id: "data-science",
    label: "Data Science",
    description: "Find patterns in data and build models that predict what comes next.",
    image: "/images/data-science.jpg",
    keywords: ["python", "statistics", "machine learning", "pandas", "numpy", "scikit-learn", "data scientist"],
    trending: true,
  },
  {
    id: "data-analyst",
    label: "Data Analyst",
    description: "Turn raw numbers into answers and dashboards people act on.",
    image: "/images/dashboards.jpg",
    keywords: ["sql", "excel", "power bi", "tableau", "dashboards", "reporting", "business analytics"],
    trending: true,
  },
  {
    id: "cloud-engineer",
    label: "Cloud Engineer",
    description: "Design, deploy and run reliable systems in the cloud.",
    image: "/images/cloud.jpg",
    keywords: ["aws", "azure", "devops", "docker", "kubernetes", "terraform", "networking", "ci/cd"],
    trending: true,
  },
  {
    id: "ai-engineer",
    label: "AI Engineer",
    description: "Build products powered by deep learning and language models.",
    image: "/images/llm.jpg",
    keywords: ["deep learning", "llm", "genai", "nlp", "pytorch", "rag", "transformers", "mlops"],
    trending: false,
  },
];

export function careerPathLabel(id) {
  return CAREER_PATHS.find((p) => p.id === id)?.label ?? id;
}

// Every word must match the label or a keyword. Label matches come first.
export function searchCareerPaths(query) {
  const q = query.trim().toLowerCase();
  if (!q) return CAREER_PATHS;
  const words = q.split(/\s+/);

  function score(path) {
    const label = path.label.toLowerCase();
    const haystack = [label, ...path.keywords].join(" ");
    if (!words.every((w) => haystack.includes(w))) return 0;
    if (label.startsWith(q)) return 3;
    if (words.every((w) => label.includes(w))) return 2;
    return 1;
  }

  return CAREER_PATHS.map((path) => ({ path, rank: score(path) }))
    .filter((r) => r.rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .map((r) => r.path);
}
