import type { Project } from "@/types";

/**
 * Add / edit projects here — the UI reads from this array, so no component
 * changes are needed. `links.demo` / `links.github` are optional; the card
 * shows "Repo soon" / "Demo soon" automatically when a link is empty.
 */
export const projects: Project[] = [
  {
    slug: "careermentor",
    title: "CareerMentor",
    tagline:
      "AI-assisted platform for student assessments, evaluation, and performance insights.",
    category: ["AI/ML", "Full Stack"],
    featured: true,
    glyph: "🧭",
    overview:
      "A full-stack platform where students and faculty manage assessments while an AI engine evaluates answers and surfaces performance analytics.",
    problem:
      "Manually creating, grading, and analysing student assessments is slow and hard to scale for faculty.",
    solution:
      "A Next.js + Django app that handles assessment creation, AI-driven scoring and feedback, and role-based dashboards for students and faculty.",
    features: [
      "AI-driven evaluation with scoring & feedback",
      "Assessment creation & question management",
      "Student and faculty profiles",
      "Performance analytics dashboards",
    ],
    stack: ["Next.js", "TypeScript", "React", "Django", "REST APIs", "PostgreSQL"],
    links: {
      github: "https://github.com/DevangMittal23/Careermentors",
      demo: "https://careermentors.onrender.com/",
    },
  },
  {
    slug: "linguify",
    title: "Linguify",
    tagline:
      "Practice spoken English with real-time AI feedback and live group rooms.",
    category: ["AI/ML", "Full Stack"],
    featured: true,
    glyph: "🗣️",
    overview:
      "A full-stack app for practising English speaking — solo or in group rooms — with real-time transcription, grammar checking, and English-only enforcement.",
    problem:
      "Learners rarely get real-time feedback on spoken English or a space to practise conversation without a tutor.",
    solution:
      "Real-time WebRTC rooms plus a Whisper/PyTorch audio pipeline give live transcription, grammar correction, and automatic English enforcement.",
    features: [
      "Solo practice with speaking feedback",
      "Group discussion rooms over WebRTC",
      "Real-time transcription & grammar check",
      "Automatic English-only enforcement",
    ],
    stack: ["Django", "WebRTC", "Whisper", "PyTorch", "WebSockets", "JavaScript"],
    links: {
      github: "https://github.com/DevangMittal23/LinguiFy---Learn-Grow-Speak",
      demo: "",
    },
  },
  {
    slug: "covid-19-eda-dashboard",
    title: "COVID-19 EDA Dashboard",
    tagline: "Interactive dashboard exploring global COVID-19 trends.",
    category: ["Data Analytics"],
    glyph: "📊",
    overview:
      "A Streamlit dashboard for exploratory analysis of COVID-19 data, with interactive visualisations and support for uploading custom datasets.",
    problem:
      "Raw COVID-19 datasets are hard to interpret without interactive tooling to slice trends and comparisons.",
    solution:
      "A Streamlit app that cleans the data and renders interactive charts for trends, spread, and country-level breakdowns — plus custom dataset upload.",
    features: [
      "Interactive data visualisations",
      "Trend & spread analysis",
      "Upload your own dataset",
      "Built on Streamlit",
    ],
    stack: ["Python", "Streamlit", "Pandas", "Matplotlib", "EDA"],
    links: {
      github: "https://github.com/DevangMittal23/Covid-19-data-Analysis-Dashboard",
      demo: "https://dv-assignment-4jw3mcu2gdxmivgb9q2bmf.streamlit.app/",
    },
  },
  {
    slug: "huddang",
    title: "HUDdang (हड्डाँग)",
    tagline: "A wellness web app for building healthier daily routines.",
    category: ["Full Stack"],
    glyph: "🩺",
    overview:
      "A wellness-focused web application built on Next.js with a Supabase backend for authentication and data.",
    problem:
      "Staying consistent with healthy daily habits is hard without a simple place to track and stay accountable.",
    solution:
      "A modern Next.js + Supabase app that provides authentication and a clean interface for wellness tracking.",
    features: [
      "Supabase-backed authentication & data",
      "Wellness / habit tracking",
      "Responsive Next.js interface",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "React"],
    links: {
      github: "https://github.com/DevangMittal23/Wellsy",
      demo: "",
    },
  },
];

export const projectCategories = [
  "All",
  "AI/ML",
  "Full Stack",
  "Data Analytics",
] as const;
