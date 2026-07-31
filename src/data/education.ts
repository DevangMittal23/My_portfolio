import type { TimelineItem } from "@/types";

/**
 * The Timeline is now the single home for the journey — education, the
 * internship, the hackathon finalist result, and major project work all live
 * here as entries.
 */
export const timeline: TimelineItem[] = [
  {
    year: "Aug 2024",
    title: "Started B.Tech CSE (Hons.)",
    subtitle: "GLA University, Mathura · CGPA 8.19 / 10",
    description:
      "Began Computer Science Engineering (Hons.) with a specialization in AI & Data Analytics. Coursework spans Machine Learning, Deep Learning, DSA, DBMS, Operating Systems, and Computer Networks.",
    kind: "education",
  },
  {
    year: "2025",
    title: "Hackathons & Top Grand Finalist",
    subtitle: "Build with Gemini Hackathon — Solidity Guardian",
    description:
      "Competed in hackathons and built Solidity Guardian, an AI security copilot for Web3 smart-contract auditing, reaching the grand finale among the top teams.",
    kind: "hackathon",
  },
  {
    year: "2025 – 26",
    title: "Built AI & full-stack products from scratch",
    subtitle: "CareerMentor · Linguify · COVID-19 EDA · HUDdang",
    description:
      "Shipped production-style systems across LLM applications, speech/NLP, data analytics dashboards, and full-stack web apps.",
    kind: "project",
  },
  {
    year: "Jul 2026",
    title: "AI / Web Development Intern",
    subtitle: "Pragyan Impact Solutions",
    description:
      "Led a product website redesign with a modern, responsive UI, integrated AI features into existing flows, improved frontend performance, and worked end to end within a real software team.",
    kind: "internship",
  },
  {
    year: "Now",
    title: "Targeting top AI & SWE roles",
    subtitle: "Agentic AI · Cybersecurity · Intelligent systems",
    description:
      "Focused on agentic AI, cybersecurity, and large-scale software — open to internships and collaborations.",
    kind: "goal",
  },
];
