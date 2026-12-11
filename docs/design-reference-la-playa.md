# Design Extraction — La Playa [Studio]

- **Reference:** <https://www.laplaya.studio/>
- **Extracted:** 2026-12-11 (desktop 1440px + mobile)
- **Purpose:** Use the reference as a visual language for Emmanuel's developer portfolio, not as a copy.
- **Status:** Implemented in `css/styles.css` + `js/main.js` (2026-12-11). Awaiting visual review.

> Note: La Playa uses commercial/licensed typefaces and its own photography. We will
> **not** copy their fonts, images, or copy. We will reproduce the *design system* with
> open-source typefaces and original content.

---

## 1. What the reference actually is

A boutique design studio site built on Squarespace with heavy custom CSS. Its design is
**editorial, coastal, and typographic**:

- Warm sand paper background with coral-red ink.
- One gigantic display headline per page, set in uppercase with very tight leading.
- Everything else is small, uppercase, monospaced "technical" text.
- Serif italics used as emphasis inside large body copy.
- Photography shown in a dense, full-bleed grid with thin dashed coral borders.
- No rounded corners, no shadows, no gradients. Flat ink-on-paper aesthetic.
- Playful micro-details: language pills, scrollbar colors, selection color, a live clock,
  asterisk footnotes, [bracketed] studio name.

The emotional effect: **confident, warm, human, slightly retro, gallery-like.**

---

## 2. Extracted design tokens

### Color (sampled from CSS + computed styles)

| Token | Value | Role in reference |
| --- | --- | --- |
| Sand | `#f4efe3` | Page background |
| Ink | `#232323` | Base text |
| Papaya | `#ff5239` | Hero display, dashed borders, accents, buttons |
| Papaya ink (computed) | `#f74c25` | Large body copy + links (slightly darker than brand papaya) |
| Lime | `#cfe37d` | Text selection, scrollbar track |
| Sea | `#1bbfbe` | Scrollbar hover accent |

**Accessibility note (ours must be better):**

- Papaya `#ff5239` on sand = **2.81:1** → fails WCAG AA even for large text.
- White on papaya = **3.22:1** → fails normal text.
- Black on papaya = **4.88:1** → passes AA.
- Proposed accessible adaptation:
  - **Ember `#b3341f`** for small/normal accent text on sand = **5.34:1**.
  - Keep **papaya** for large display type, rules, and decoration (accept as decorative,
    or use ember for the text itself).
  - Buttons: papaya background + **ink text**, not white.
  - Lime and sea only as backgrounds with ink text (11.18:1 and 6.92:1).

### Typography (computed)

| Element | Reference style |
| --- | --- |
| Display `h1` | P3, **7.8vw** (112px at 1440), line-height **0.89**, uppercase |
| Mobile `h1` | P3, **16vw** |
| Body / labels / nav / `h2`–`h4` | Marfa Mono, **12px** (11px mobile), uppercase |
| Large body `p` | P3, **21.6px** (1.8rem at 12px root), line-height 1.1, justified, tracking −0.02em |
| Emphasis inside large body | Cardinal serif, **48px**, line-height 1.1, tracking −0.03em |
| Buttons | PT Mono, 12px, uppercase, letter-spacing 0.02em |
| Root font size | 12px |

**Type roles to reproduce with open fonts:**

- Display → **Archivo** (700/800, tight tracking) or **Bricolage Grotesque**.
- Mono labels/body-meta → **IBM Plex Mono** (neutral, close to Marfa Mono).
- Serif emphasis → **Instrument Serif** italic (close to Cardinal's editorial feel).
- Readable paragraph text → **Inter** (already loaded) or **Instrument Sans**.
  Do **not** set long paragraphs in 12px uppercase mono; that is a style accent, not body copy.

### Spacing / layout

- Page padding: **1vw** (14.4px at 1440px).
- Max page width: **1920px**.
- Photo grid: **5 columns** desktop, gap **1vw**, items ~270×203px (4:3).
- Mobile grid: **3 columns** (custom CSS), captions shrink to 9px.
- Vertical rhythm: full-bleed sections separated by **100px** spacer sections, not margins.
- Text column in about page: ~706px wide (about 50% of page), centered.

### Borders / shape

- **1px dashed papaya** on gallery items, form fields, footer top.
- **0px border-radius** everywhere (square corners).
- **No box-shadows, no gradients.**
- Section dividers: dashed coral rules (intended, though one custom rule suppresses them
  on the home page).

### Components

- **Header:** 4 flex zones — logo (25%), status/clock (50%), language pills + nav (25%).
  Small mono uppercase, no sticky behavior in the custom header.
- **Buttons:** square, papaya fill, 1vw/1.67vw padding, mono uppercase, white text
  (we will use ink text for contrast).
- **Form fields:** sand background, 1px dashed ember/papaya border, square, 10px padding,
  mono input text; uppercase labels.
- **Language pills:** papaya circle, sand text.
- **Gallery tiles:** image flush to dashed border, mono caption beneath, hover overlay
  ("YOUR DREAM HERE") and image fade.
- **Marquee:** scrolling press logos in mono uppercase on a dark strip.
- **Footer:** dashed top rule, tiny centered mono copyright.

### Motion / interaction

- Smooth scroll.
- Gallery item hover: image opacity/scale change + overlay label.
- Marquee loop.
- Squarespace global reveal animations were disabled — the site is mostly static ink.
- Custom scrollbar (lime track, papaya thumb, sea hover).
- Lime text selection.

---

## 3. Design DNA — what to carry over

1. **Paper + ink palette** (sand background, warm black text, coral accents).
2. **One giant display statement**, uppercase, very tight leading.
3. **Tiny uppercase mono labels** for nav, meta, captions, section numbering.
4. **Serif italic emphasis** inside large copy.
5. **Thin dashed rules** as the main structural device instead of cards/shadows.
6. **Square corners, flat surfaces, no shadows.**
7. **Full-bleed dense grids** with 1vw gutters.
8. **Editorial details:** asterisks, brackets, live status line, pills, custom selection.
9. **Generous negative space** around text, but dense image grids.
10. **Warm, playful confidence** — not corporate, not "SaaS dark mode".

## 4. What not to copy

- Licensed fonts (P3, Marfa Mono, Cardinal, Henry) and their files.
- La Playa photography, client work, copy, logo, or brand name.
- Exact page composition (we have different content).
- 12px uppercase body text for long paragraphs (readability/accessibility issue).
- Low-contrast coral body text at small sizes.
- 9px mobile captions.

---

## 5. Proposed application to the portfolio

### Global

- **Palette:** sand `#f4efe3` background, ink `#232323` text, papaya `#ff5239` display/rules,
  ember `#b3341f` small accent text/links, lime `#cfe37d` selection/highlight, sea `#1bbfbe`
  sparingly for tags/status.
- **Type:** Archivo (display + headings), IBM Plex Mono (labels/meta/captions),
  Instrument Serif italic (emphasis), Inter (readable body copy).
- **Borders:** 1px dashed papaya rules between sections and around project tiles.
- **Corners:** 0 radius. **Shadows:** none.
- **Layout:** full-width with 1vw page padding, max 1600–1920px; inner prose max ~68ch.
- **Motion:** subtle; respect `prefers-reduced-motion`.

### Header

- Left: `Emmanuel [Parreno]` in mono.
- Center: `Batangas, PH · Open to internships` + local time (optional live clock).
- Right: nav links in mono uppercase; mobile menu wraps below.
- Hairline dashed papaya bottom border; sand background.

### Hero

- Replace the current dark terminal card with the La Playa approach:
  - Tiny mono meta line: `PORTFOLIO — 2026` / `BS IT · NETWORKING TECHNOLOGY`.
  - Giant uppercase statement (3–4 lines), e.g.:
    **“I BUILD LOCAL-FIRST SOFTWARE FOR THE REAL WORLD\*”**
  - Asterisk footnote: `*Offline-first, network-aware, and built to keep working.`
  - Short large P3-style intro in justified text with **serif italic emphasis**.
  - Square papaya CTA buttons: `VIEW PROJECTS`, `DOWNLOAD CV`.
  - A status/meta row: location, availability, GitHub.
- Optional: portrait or a full-bleed project collage on the next row. (Needs asset decision.)

### About

- Large justified paragraph block (~60–70% width) with serif emphasis.
- Replace the facts card with a **mono definition table** with dashed row rules:
  `BASED IN`, `EDUCATION`, `FOCUS`, `CURRENTLY`.
- Keep the copy from the CV.

### Skills

- Move away from four rounded cards → a **text-first index**:
  - Four rows: `LANGUAGES`, `FRAMEWORKS`, `NETWORKING & SECURITY`, `TOOLS`.
  - Label in mono uppercase left, items as comma-separated text or outline pills right.
  - 1px dashed rule between rows.
- Add one marquee strip: `LOCAL-FIRST · NETWORKING · CTF · LINUX · DOCKER · FLUTTER · ...`

### Projects

- **3-column full-bleed grid** (2 at tablet, 1 at mobile) with 1vw gaps.
- Each tile:
  - 4:3 cover image or typographic cover (project monogram / screenshot).
  - 1px dashed papaya border; square corners.
  - Caption bar: title left, year right, mono uppercase.
  - Tech tags as small outline pills.
  - Hover: papaya overlay or image color/scale shift + `VIEW PROJECT ↗`.
- Featured projects can span 2 columns for hierarchy.
- "More work" remains a compact dashed-rule list.

### Achievements

- Editorial ledger, not cards:
  - 3-column rows: year | competition | placement pill.
  - One-line description in mono/sans beneath.
  - Dashed separators, hover row highlight (lime/papaya tint).
- Keep gold/silver/bronze as text or small pills using accessible colors.

### Education

- Large statement block: school + degree, with mono meta and dashed rules.
- Keep relevant tags as outline pills.

### Certifications

- Two-column index list with issuer + year in mono, title in sans.
- Dashed rules; no cards.

### Contact

- Full-bleed section with giant display: **“LET'S BUILD SOMETHING USEFUL.”**
- Email as a large underlined link; square papaya button; GitHub/LinkedIn.
- Footer: dashed top rule, tiny mono `© 2026 EMMANUEL P. PARRENO · BUILT WITH HTML/CSS/JS`.

### Extras

- Custom scrollbar + lime selection (desktop only).
- Live local time in the header (optional, small JS).
- Subtle scroll reveal using IntersectionObserver.
- Optional marquee strip.
- `prefers-reduced-motion` support.
- Skip link, focus rings, semantic landmarks.

---

## 6. Implementation plan

| Phase | Work | Files |
| --- | --- | --- |
| 0 | Approve direction + decisions below | — |
| 1 | Tokens, fonts, global type/color/reset | `css/styles.css` |
| 2 | Header + hero + footer shell | `index.html`, CSS |
| 3 | About + skills + marquee | `index.html`, CSS |
| 4 | Projects grid + achievements ledger | `index.html`, CSS |
| 5 | Education + certifications + contact | `index.html`, CSS |
| 6 | JS: nav, clock, reveals, active nav, back-to-top | `js/main.js` |
| 7 | Responsive QA + accessibility + contrast audit | CSS/HTML |
| 8 | Replace placeholders with real links/screenshots; deploy to GitHub Pages | all |

We already have `index.html` with all CV content and placeholders. The restyle can reuse the
markup with targeted changes (skills cards → index rows, project covers → image/typographic
tiles, achievements cards → ledger). No framework needed.

---

## 7. Decisions (approved)

1. **Fidelity:** full La Playa-inspired redesign — sand paper, coral ink, giant display
   type, dashed rules, editorial grids.
2. **Palette:** sand + papaya + black, with an accessible **ember** (`#b3341f`) for small
   accent text and a slightly darkened **papaya-text** (`#e8442c`) for large display type.
   Lime is used only for selection/highlights; sea is used on one project cover and a tag.
3. **Project visuals:** typographic covers (flat palette panels with monogram + year).
   Real screenshots can replace them later.
4. **Hero media:** pure type — no portrait, no collage.

## 8. What was implemented

- `css/styles.css`: design tokens, fluid display scale, dashed-rule section system,
  editorial header, full-width project grid, achievement ledger, certification index,
  dark contact band, marquee, custom selection/scrollbar, reduced-motion handling.
- `js/main.js`: mobile nav (Escape/outside-click/resize), PHT clock, active-section nav,
  staggered scroll reveals, back-to-top, footer year.
- `assets/favicon.svg`: sand square with coral dashed border and `EP` monogram.
- Contrast audit: all informational text passes WCAG AA; only decorative coral brackets
  and header separators (both `aria-hidden`) sit below 4.5:1.
- Responsive audit: no horizontal overflow from 320px to 1920px; no console errors.
- No-JS fallback: content is visible and the mobile nav renders statically.
