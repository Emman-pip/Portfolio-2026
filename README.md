# Emmanuel P. Parreno — Portfolio

A personal developer portfolio for **Emmanuel P. Parreno**, an Information Technology
student majoring in Networking Technology at Batangas State University. The site focuses
on local-first software, networking, security, and competitive programming.

**Live site:** <https://emman-pip.github.io/Portfolio-2026/>

Built with plain **HTML, CSS, and JavaScript** — no framework, no build step, no
dependencies to install.

## Overview

- Single-page layout: hero, about, skills, projects, achievements, education,
  certifications, and contact.
- Editorial visual language inspired by [La Playa Studio](https://www.laplaya.studio/):
  sand paper background, coral display type, dashed rules, and dense typographic grids.
- Typographic project covers instead of screenshots for now.
- Fully static and deployed on GitHub Pages.

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styles | Modern CSS (custom properties, grid, clamp, container-free fluid scale) |
| Behaviour | Vanilla JavaScript (IntersectionObserver, Intl, matchMedia) |
| Type | Archivo, IBM Plex Mono, Instrument Serif, Inter via Google Fonts |
| Hosting | GitHub Pages (static, relative paths) |

## Project structure

```text
portfolio/
├── index.html                        # Page content and structure
├── css/
│   └── styles.css                    # Design tokens, layout, components, responsive rules
├── js/
│   └── main.js                       # Nav, clock, reveals, active links, back-to-top
├── assets/
│   └── favicon.svg                   # Sand/coral EP monogram
├── cv.pdf                            # Source CV, linked from the hero
├── docs/
│   └── design-reference-la-playa.md  # Extracted design system and decisions
├── AGENTS.md                         # Working context and decisions log
└── README.md
```

## Run locally

No install or build step is required.

```bash
# From the project root
python3 -m http.server 8000
# Open http://localhost:8000
```

Opening `index.html` directly in a browser also works.

## Design system

| Token | Value | Role |
| --- | --- | --- |
| Sand | `#f4efe3` | Page background |
| Sand deep | `#ece5d5` | Tinted sections |
| Ink | `#232323` | Body text |
| Papaya | `#ff5239` | Display type, rules, buttons |
| Papaya text | `#e8442c` | Large coral text (AA for large type) |
| Ember | `#b3341f` | Small accent text and links (AA) |
| Lime | `#cfe37d` | Text selection, champion badges |
| Sea | `#1bbfbe` | Supporting project cover accent |

Square corners, no shadows, 1px dashed coral rules, and a fluid display scale that grows
to `132px` on wide screens. The full extraction and rationale live in
[`docs/design-reference-la-playa.md`](docs/design-reference-la-playa.md).

## Accessibility

- WCAG AA contrast for all informational text; decorative coral elements are
  `aria-hidden`.
- Skip link, visible focus rings, semantic landmarks, and keyboard-operable navigation.
- Mobile menu supports Escape, outside click, and resize.
- Reveal animations respect `prefers-reduced-motion`.
- Without JavaScript, content stays visible and the mobile navigation renders statically.

## Remaining placeholders

These items are intentionally placeholders:

- LinkedIn profile URL (hero social links).
- Project repository and live-demo URLs (project cards).
- Project cover screenshots, if the typographic covers should be replaced.
- Open Graph image and final social metadata.

## Deployment

The site is live at <https://emman-pip.github.io/Portfolio-2026/>.

It is published with GitHub Pages from branch `main`, folder `/ (root)`:

1. In **Settings → Pages**, choose **Deploy from a branch**.
2. Select branch `main` and folder `/ (root)`.
3. Push to `main` to publish updates.

All asset paths are relative, so the site works from the repository subpath as well as a
custom domain.

## Credits

- Design language inspired by [La Playa Studio](https://www.laplaya.studio/). No fonts,
  images, copy, or code from the reference were copied.
- Typefaces are served by Google Fonts under their respective open licenses.
- All portfolio content and the CV belong to Emmanuel P. Parreno.
