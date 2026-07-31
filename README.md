# Devang Mittal — Portfolio

A premium, production-ready personal portfolio built with **Next.js 16 (App Router)**,
**React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js**, and **Framer Motion**.

Dark, minimal, fast, and fully responsive — designed in the spirit of Vercel / Linear /
Anthropic rather than a template.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## ✏️ Where to edit content (no UI changes needed)

All content lives in `src/data/` — components read from these files.

| What | File |
| --- | --- |
| Name, tagline, socials, email, resume URL, GitHub username | `src/data/site.ts` |
| Projects (case studies, stack, links) | `src/data/projects.ts` |
| Skills (grouped) + tech marquee | `src/data/skills.ts` |
| Experience | `src/data/experience.ts` |
| Education, achievements, timeline | `src/data/education.ts` |

### 🔗 Placeholders to replace (search for `// TODO`)

In `src/data/site.ts`:

- `email` — confirm your public contact email
- `github` + `githubUser` — your profile URL **and** username (username powers the live GitHub stats)
- `linkedin` — your LinkedIn URL
- `resumeUrl` — drop `resume.pdf` into `/public` (see `public/resume-placeholder.txt`) or point to an external URL
- `url` — your production domain (used for SEO / OG / sitemap)

Per-project GitHub/demo links live in `src/data/projects.ts` (`links.github` / `links.demo`).
Buttons hide automatically when a link is empty.

## Features

- Three.js particle-field hero (auto-disabled for reduced-motion users)
- Lenis smooth scrolling, magnetic buttons, 3D tilt cards, custom cursor
- Scroll progress bar, back-to-top, entrance loader, animated nav with active-section tracking
- Projects: filter + search + case-study modal
- Live GitHub stats via the public GitHub API (repos, stars, followers, top languages, contribution graph)
- Contact form (opens the visitor's mail client — no backend required)
- SEO: metadata, Open Graph, Twitter cards, JSON-LD, dynamic OG image, `sitemap.xml`, `robots.txt`, web manifest
- Fully responsive, keyboard-accessible, `prefers-reduced-motion` aware

## Wiring the contact form to a backend (optional)

`src/components/sections/Contact.tsx` currently composes a `mailto:` link. To send without
opening a mail client, replace `handleSubmit` with a POST to Formspree, Resend, or a Next.js
route handler.

## Deploy

Optimized for **Vercel** — push to a Git repo and import. All routes are statically prerendered.
