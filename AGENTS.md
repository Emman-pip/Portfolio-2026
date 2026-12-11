# Portfolio Project — Working Context

> Living document. Update this file as decisions are made so future sessions have full context.

## Goal

Build a personal **developer portfolio** site using **plain HTML, CSS, and JavaScript**
(no framework, no build step unless we explicitly decide otherwise later).

## Role / Collaboration Rules

- The user is the product owner: they describe plans, I implement them.
- **If a plan is missing details or has ambiguity, ask before coding.** Don't invent
  content, design decisions, or requirements.
- Work incrementally: agree on the plan for a section, build it, review, then move on.
- Keep code clean, semantic, responsive, and accessible (keyboard + screen reader friendly).
- Prefer native browser APIs over dependencies. No npm packages unless approved.
- Do not delete or restructure existing files without confirmation.

## Repository State (as of 2026-12-11)

- Repo: `portfolio` (git, branch `main`).
- HEAD is a Create Next App scaffold (Next.js 16, React 19, TypeScript, Tailwind).
- **All scaffold files are currently deleted in the working tree** (uncommitted) —
  the intent is to replace it with a plain HTML/CSS/JS site.
- `.next/` build cache is stale/leftover; safe to remove once we confirm the Next.js
  scaffold is abandoned.
- The old `AGENTS.md` was auto-generated Next.js guidance and has been replaced by this file.
- `cv.pdf` is the source of truth for content (name, projects, achievements, skills,
  certifications, education).
- `index.html` has been built with all content and placeholder links/images.
- `css/styles.css` contains the full La Playa-inspired design system (tokens, layout,
  components, responsive rules).
- `js/main.js` contains mobile nav, PHT clock, active-section nav, scroll reveals,
  back-to-top, and footer year.
- `assets/favicon.svg` created.
- `docs/design-reference-la-playa.md` contains the extracted design system and the
  approved implementation decisions.
- Site has passed local QA: no console errors, no horizontal overflow from 320–1920px,
  WCAG AA contrast for informational text, working no-JS fallback.

## Planned Stack

- `index.html` — single-page portfolio (semantic sections).
- `css/styles.css` — layout, theme, responsive rules.
- `js/main.js` — interactions (nav, animations, form handling, etc.).
- `assets/` — images, icons, resume PDF, project screenshots.
- Optional: `projects/` or separate pages if the site grows beyond one page.

## Decisions Log

| Date | Decision | Notes |
| ---- | -------- | ----- |
| 2026-12-11 | Use plain HTML/CSS/JS (no framework) | Per user request |
| 2026-12-11 | Ask clarifying questions before building | Per user request |
| 2026-12-11 | Host on **GitHub Pages** | Static hosting only: use relative paths, no server-side code |
| 2026-12-11 | Content comes from `cv.pdf` | Sections: About, Skills, Projects, Achievements, Education, Certifications, Contact |
| 2026-12-11 | Visual reference: **laplaya.studio** | Extract design language, not copy fonts/images/content; see `docs/design-reference-la-playa.md` |
| 2026-12-11 | Placeholders for links/images | Real GitHub/email used; LinkedIn + project links + visuals are placeholders |
| 2026-12-11 | Full La Playa-inspired design | Sand paper, coral ink, giant display type, dashed rules, editorial grids |
| 2026-12-11 | Palette: sand + papaya + ink | Ember `#b3341f` for small accents; darkened `#e8442c` for large coral text; lime for selection |
| 2026-12-11 | Typographic project covers | Flat palette panels + monogram + year; real screenshots can replace later |
| 2026-12-11 | Pure-type hero | Giant statement + footnote + intro + CTAs; no portrait/collage |

## Current Status

- Content architecture complete in `index.html`.
- **Visual design implemented**: `css/styles.css` + `js/main.js` + `assets/favicon.svg`.
- Design extraction, approved decisions, and implementation notes live in
  `docs/design-reference-la-playa.md`.
- **Next:** user visual review, then replace placeholders (LinkedIn, project links,
  screenshots) and set up GitHub Pages deployment.
- No npm packages were added to the project; QA tooling was installed only in `/tmp`.

## Hosting Constraints (GitHub Pages)

- Purely static: no server-side logic, no build step (unless we add one later).
- Use **relative paths** (e.g. `css/styles.css`, not `/css/styles.css`) so the site works
  under `username.github.io/repo-name/` as well as a custom domain.
- Contact form must be static: `mailto:` link, social links, or a client-side form
  service (Formspree/Web3Forms) — no PHP/Node backend.

## Open Questions (user will answer when ready)

1. ~~Sections~~ → **answered**: About, Skills, Projects, Achievements, Education,
   Certifications, Contact (guided by `cv.pdf`).
2. ~~Visual direction~~ → **answered**: full La Playa-inspired, sand + papaya + ink,
   typographic project covers, pure-type hero.
3. Content → **answered**: CV data + placeholders for links/images; real assets later.
4. Contact → **interim**: `mailto:` + GitHub; form service still undecided.
5. Extras → **answered for now**: scroll reveals, active nav, PHT clock, marquee,
   back-to-top, custom selection/scrollbar, favicon, reduced-motion support.
   Still open: dark-mode toggle (not planned), SEO/OG image, multi-page.
6. Repo/site naming for GitHub Pages (user site vs project site) → TBD when deploying.

## Content Inventory (from `cv.pdf`)

- Name: Emmanuel P. Parreno
- Title / tagline: IT student · Competitive programmer · Local-first builder
- Contact: parrenoemmanuel755@gmail.com · GitHub: <https://github.com/Emman-pip>
- Bio: BS IT (Networking Technology), Batangas State University – JPLPC Malvar Campus;
  builds offline-first apps, self-hosted tools, and network-aware systems.
- Skills: Python, JavaScript, TypeScript, C, Java, Dart, PHP, SQL, Bash, HTML/CSS;
  Node.js, FastAPI, Flask, Laravel, Flutter, React, Inertia.js, Tailwind, LiteRT/Gemma;
  MikroTik, LAN/Mesh, captive portals, CTF; Linux, Docker, AWS, Git, FFmpeg, yt-dlp,
  Neovim, Emacs.
- Projects: Docdoc, Revai, SAPOT, WORKS, OwnYute, Pacheres, Scribe, Emacs/Neovim,
  Invento, Edwin's Electrical Services.
- Achievements: DICT HackForGov 2026/2025, SITESPHIL CTF 2026, YoungLIFTers 2026,
  ISITE national C champion 2025/2024, Batangas IT Conference 2024, CodeChamp 2024,
  DataBiz 2024.
- Education: Batangas State University – JPLPC Malvar Campus, BS IT, 2022–Present.
- Certifications: CCST, PhilNITS IP Passport, NetRiders Bronze, Intro to Cyber Security,
  Linux Unhatched, AWS Cloud Foundations, TOPCIT Level III, Human Firewall 2.0.
- Resume: `cv.pdf` (linked from hero).
