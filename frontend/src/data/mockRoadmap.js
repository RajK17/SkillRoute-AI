// Mock data standing in for a future AI roadmap-generation backend.
// Replace generateMockRoadmap() with a POST /roadmap/generate call once that API exists.

export const CAREER_PATHS = [
  { id: "data-science", label: "Data Science" },
  { id: "data-analyst", label: "Data Analyst" },
  { id: "cloud-engineer", label: "Cloud Engineer" },
  { id: "ai-engineer", label: "AI Engineer" },
];

export const TRENDING_PATHS = CAREER_PATHS.slice(0, 3);

const TOPIC_LIBRARY = {
  "data-science": [
    {
      title: "Statistics",
      subtopics: ["Linear Algebra", "Probability", "Project", "EDA"],
    },
    {
      title: "Python for Data Science",
      subtopics: ["NumPy", "Pandas", "Project", "Visualization"],
    },
    {
      title: "Machine Learning",
      subtopics: ["Scikit-learn", "Model Evaluation", "Project", "Deployment"],
    },
  ],
  "data-analyst": [
    {
      title: "SQL Fundamentals",
      subtopics: ["Queries", "Joins", "Project", "Aggregations"],
    },
    {
      title: "Data Visualization",
      subtopics: ["Excel", "Power BI", "Project", "Dashboards"],
    },
    {
      title: "Business Analytics",
      subtopics: ["KPIs", "A/B Testing", "Project", "Reporting"],
    },
  ],
  "cloud-engineer": [
    {
      title: "Cloud Fundamentals",
      subtopics: ["AWS Basics", "Networking", "Project", "IAM"],
    },
    {
      title: "Containers",
      subtopics: ["Docker", "Kubernetes", "Project", "CI/CD"],
    },
    {
      title: "Infrastructure as Code",
      subtopics: ["Terraform", "Monitoring", "Project", "Security"],
    },
  ],
  "ai-engineer": [
    {
      title: "Deep Learning",
      subtopics: ["Neural Networks", "PyTorch", "Project", "CNNs"],
    },
    {
      title: "NLP & LLMs",
      subtopics: ["Transformers", "Fine-tuning", "Project", "RAG"],
    },
    {
      title: "MLOps",
      subtopics: ["Model Serving", "Monitoring", "Project", "Scaling"],
    },
  ],
};

function makeTopicId(week, index) {
  return `week-${week}-topic-${index}`;
}

export function generateMockRoadmap(careerPathId, formData) {
  const topics = TOPIC_LIBRARY[careerPathId] || TOPIC_LIBRARY["data-science"];

  const weeks = topics.map((topic, index) => ({
    week: index + 1,
    id: makeTopicId(index + 1, index),
    title: topic.title,
    subtopics: topic.subtopics,
    done: false,
    checklist: [
      { key: "video", label: "Youtube video", done: false },
      { key: "document", label: "Document", done: false },
      { key: "projects", label: "Projects", done: false },
      { key: "quiz", label: "Coding questions", done: false },
    ],
  }));

  return {
    careerPathId,
    formData,
    weeks,
  };
}
