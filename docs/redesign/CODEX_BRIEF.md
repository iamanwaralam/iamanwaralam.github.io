# Redesign brief: GitHub-profile style layout

You are redesigning Anwar Alam's personal portfolio. Read this whole file before
changing anything. Record your work in `docs/redesign/CODEX_LOG.md` as described
at the end. That log is how the owner and other assistants will know what you did.

## Hard rules

1. Work only on a new branch, `redesign-github-style`, created from `main`.
2. **Never push, merge or deploy.** Pushing to `main` publishes the live site.
   The owner reviews first.
3. **Don't change any wording, numbers or claims.** All content comes from
   `src/data/*.ts`. The CV in `public/resume/` is the source of truth. If text
   seems wrong, note it in the log instead of editing it.
4. Every existing URL must keep working.
5. Don't change `public/resume/`, package versions, or `.github/workflows/`.
6. Don't add heavy dependencies. Keep the site fast.

## Project facts

- Repo: `/Users/imusk/personal/portfolio`, GitHub `iamanwaralam/iamanwaralam.github.io`.
  Live at https://iamanwaralam.github.io. GitHub Actions deploys every push to `main`.
- Stack: React 19, TypeScript, Vite 6, Tailwind CSS v4, React Router 7,
  Framer Motion, GSAP, react-icons, lucide-react. Fonts: Inter, Space Grotesk,
  JetBrains Mono (via @fontsource).
- Scripts: `npm run dev`, `npm run lint`, `npm run type-check`, `npm run build`.
- Content: `src/data/` holds `profile.ts`, `about.ts`, `projects.ts`,
  `caseStudies.ts`, `experience.ts`, `skills.ts`, `services.ts`, `site.ts` and others.
  - `projects.ts`: the card order is the array order. `featured: true` marks featured
    projects. `stores` lists app store links; render them with
    `src/components/common/StoreIcon.tsx`.
  - `hasCaseStudy` / `getProject` helpers decide which projects have a case study page.
- Current routes (`src/routes/AppRoutes.tsx`): `/`, `/projects/:slug`, `/blog`,
  `/blog/:slug`, and `*` (not found). GitHub Pages serves the app's routes through
  `public/404.html`.
- Other docs worth reading first: `docs/DESIGN_SYSTEM.md`, `docs/BRAND_GUIDELINES.md`.
- Already present and must keep working: the command palette, per-route SEO
  meta tags, JSON-LD in `src/utils/structuredData.ts`, `public/sitemap.xml`,
  `public/llms.txt`.

## Design direction

The layout is inspired by a GitHub profile page; https://www.shahtech.info/ is a
reference for **layout only**.

- Do **not** copy that site's content, widgets, wording or text-art name.
- Do not use GitHub's logo or branding.
- Keep this site's own colours and fonts, adjusted to the new layout: subtle 1px
  borders, `rounded-md` boxes, compact spacing.

### 1. Top bar (every page)
- Avatar and name on the left.
- Tabs, each a real route with a count badge where it makes sense:
  Overview (`/`) · Projects (`/projects`) · Experience (`/experience`) ·
  Skills (`/skills`) · Blog (`/blog`) · Certificates (`/certificates`).
- **Compute counts from the data files. Never hard-code them.**
- Underline the active tab. On phone, the tabs scroll sideways.

### 2. Left profile column (every page)
- Sticky on desktop. On phone, stacked above the content.
- Contents: photo (from `public/profile/`), name, headline from `profile.ts`,
  location (Dubai), availability.
- Buttons: "Hire me" (goes to contact) and "Download CV" (the existing resume PDF).
- A stats line computed from the data, e.g. number of projects and live apps.
- Social links from the data.

### 3. Overview tab (`/`)
- A "README"-style card with the bio and highlights from `about.ts`.
- A "Shipping now" card listing projects with `stores` or a `liveUrl`: Netcurb,
  LetsEditPDF, Dualfon. Show their real status text and store buttons.
- Featured projects in array order, each linking to its case study.
- A short experience summary.
- Testimonials and services, wherever they fit best.
- Contact section at the bottom.
- **No** weather, sports, games, jokes or fake live data.

### 4. Projects tab (`/projects`)
- Show all project cards, reusing or adapting `src/sections/projects/ProjectCard.tsx`.
- Leave the case study pages at `/projects/:slug` unchanged in content. Restyle
  them only to match the new layout.

### 5. Experience, Skills and Certificates tabs
- Reuse the existing section components and data, restyled into the GitHub-like boxes.

### 6. Blog
- Keep `/blog` and `/blog/:slug` working, inside the new layout.

## Must not break

- All `/projects/:slug` pages and `/blog` URLs.
- Old homepage anchors (`/#projects`, `/#experience`, `/#contact`, etc.) must
  redirect or scroll to the new place.
- Add every new route to `public/sitemap.xml`. Keep `public/llms.txt` accurate.
- Each new route needs its own title and meta description, and structured data
  where it applies.
- Accessibility: visible focus states, alt text, keyboard navigation and
  reduced-motion support.

## Process

1. Create the branch.
2. Read `src/data`, `src/sections`, `src/pages`, `src/routes` and the docs above.
3. Write your plan into the log **before** making big changes.
4. Make small, clear commits on the branch.
5. Before finishing:
   - `npm run lint`: 0 errors. The 2 existing warnings in `badge.tsx` and
     `button.tsx` are known.
   - `npm run type-check` and `npm run build` pass.
   - Run the dev server and check every route at 1300px, 800px and 390px wide:
     no sideways scrolling, no console errors, all links work.
6. Don't push. Finish by filling in the "Final summary" section of the log.

## Logging: `docs/redesign/CODEX_LOG.md`

Keep this file updated as you work, not only at the end. Commit it with your changes.

- **Plan**: write it before starting.
- **Work log**: add one entry per step, newest at the bottom, with:
  - Date and time.
  - What you did and why.
  - Files created, changed or deleted.
  - Commit hash and message.
  - Checks run and their results (lint, type-check, build, browser checks),
    including failures and how you fixed them.
- **Decisions**: any choice you made that the brief didn't decide, and why.
- **Open questions / not done**: anything skipped, unsure, or that looked wrong
  in the content (don't fix content; list it here).
- **Final summary** (at the end):
  - Branch name and last commit.
  - Local URLs to review.
  - What changed.
  - Every check you ran.
  - How to undo: delete the branch.

Be honest in the log. If a check failed or something wasn't tested, say so.
