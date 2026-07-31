import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    name: "Programming",
    icon: "code",
    skills: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    name: "AI / Machine Learning",
    icon: "brain",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "NLP",
      "Computer Vision",
      "LLMs",
      "Prompt Engineering",
      "Whisper",
      "RAG",
    ],
  },
  {
    name: "Backend",
    icon: "server",
    skills: ["Django", "Flask", "REST APIs", "SQLite", "MySQL"],
  },
  {
    name: "Frontend",
    icon: "layout",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "Responsive Design"],
  },
  {
    name: "Data Analytics",
    icon: "chart",
    skills: [
      "Power BI",
      "Tableau",
      "Matplotlib",
      "Seaborn",
      "Data Visualization",
      "EDA",
    ],
  },
  {
    name: "Tools",
    icon: "wrench",
    skills: ["Git", "GitHub", "VS Code", "Streamlit", "Render", "Vercel", "Docker"],
  },
];

/** Flat marquee list for the tech strip. */
export const techMarquee = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "LLMs",
  "RAG",
  "Whisper",
  "NLP",
  "Computer Vision",
  "Django",
  "Flask",
  "React",
  "Next.js",
  "TypeScript",
  "Power BI",
  "Tableau",
  "Docker",
  "Git",
  "SQL",
];
