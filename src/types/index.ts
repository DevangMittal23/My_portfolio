export type ProjectCategory =
  | "AI/ML"
  | "Full Stack"
  | "Data Analytics"
  | "Security"
  | "Deep Learning";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory[];
  featured?: boolean;
  award?: string;
  image?: string;
  /** Emoji/short glyph used when no image is provided */
  glyph?: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  links: {
    github?: string;
    demo?: string;
    caseStudy?: string;
  };
}

export interface SkillGroup {
  name: string;
  icon: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack?: string[];
}

export interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  kind: "education" | "internship" | "hackathon" | "project" | "goal";
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
  highlight?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  period: string;
  score: string;
  coursework: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
