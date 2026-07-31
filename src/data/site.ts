import type { NavLink } from "@/types";

/**
 * ────────────────────────────────────────────────────────────────
 *  SITE CONFIG — edit everything here in one place.
 *  Swap the PLACEHOLDER values below with your real links.
 * ────────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Devang Mittal",
  shortName: "Devang",
  initials: "DM",
  roles: ["AI Engineer", "Full Stack Developer", "Data Analytics Enthusiast"],
  tagline: "Building AI products that solve real-world problems.",
  intro:
    "I build intelligent software powered by AI, automation, and modern web technologies to solve meaningful real-world problems.",
  about:
    "I'm a Computer Science engineer focused on AI and data analytics. I build production-style systems — LLM applications, computer vision, NLP, web scraping pipelines, and full-stack products — not just coursework. I care about turning messy real-world problems into fast, reliable software.",
  location: "Mathura, India",
  availability: "Open to AI / SWE internships",
  url: "https://devang.dev",

  // ── Contact & socials — REPLACE PLACEHOLDERS ──────────────────
  email: "devangmittal821@gmail.com", // TODO: confirm public contact email
  github: "https://github.com/DevangMittal23", // TODO
  linkedin: "https://www.linkedin.com/in/devang-mittal-7677a3325/?skipRedirect=true", // TODO
  twitter: "", // optional
  resumeUrl: "/resume.pdf", // TODO: drop resume.pdf into /public or use an external URL
  // Optional: drop a square photo into /public and set this (e.g. "/avatar.jpg")
  // to use your real photo as the logo/avatar. Leave empty for the SVG avatar.
  avatarUrl: "",
} as const;

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: site.github, icon: "github" as const },
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" as const },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" as const },
];
