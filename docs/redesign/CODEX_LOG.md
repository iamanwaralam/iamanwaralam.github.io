# Redesign log (GitHub-profile style)

Written by Codex while working on `docs/redesign/CODEX_BRIEF.md`.
Branch: `redesign-github-style` (not pushed).

## Plan

1. Inventory the current data, routes, page/section components, SEO and structured-data setup so the redesign reuses source-of-truth content and preserves every existing URL.
2. Build a shared GitHub-profile-inspired shell with a route-aware top tab bar and responsive sticky profile column, using existing brand tokens, fonts, profile media, social data, command palette and theme controls.
3. Add the `/projects`, `/experience`, `/skills` and `/certificates` routes, then compose the overview and standalone pages from the existing data/components without changing claims or wording.
4. Adapt project, case-study and blog presentation to the shared shell; preserve old homepage anchors through route/scroll handling and update navigation commands.
5. Update sitemap and `llms.txt`, add route-specific SEO/structured data where appropriate, and verify accessibility, responsive overflow and links.
6. Make small commits at clear milestones, recording each commit and check here. Finish with lint, type-check, build and browser checks at 1300px, 800px and 390px for every route.

## Work log

_One entry per step, newest at the bottom:_

<!--
### YYYY-MM-DD HH:MM — short title
- What and why:
- Files:
- Commit:
- Checks:
-->

### 2026-12-19 21:31 +04 — Initialized the required branch and implementation plan
- What and why: Read the complete redesign brief, design system and brand guidelines; checked the repository state; created `redesign-github-style` from local `main`; inventoried the current routes, data sources, sections, layout components, SEO and structured-data utilities; wrote this plan before major implementation.
- Files: `docs/redesign/CODEX_LOG.md`.
- Commit: `d35238c` — `Document GitHub-style redesign plan`.
- Checks: `git status --short --branch` showed clean local `main` at `657f7ac`, one commit ahead of `origin/main`; confirmed the new branch was created locally. No application checks run yet.

### 2026-12-19 21:34 +04 — Built the shared profile shell and primary tab pages
- What and why: Added the route-aware, horizontally scrollable profile tabs with computed counts; responsive sticky profile sidebar; compact bordered panel primitive; redesigned overview; and standalone Projects, Experience, Skills and Certificates pages. Updated command-palette navigation and preserved legacy homepage anchors by redirecting section-specific hashes to their new routes.
- Files: `src/components/common/ProfilePanel.tsx`, `src/components/common/index.ts`, `src/components/layout/ProfileTabs.tsx`, `src/components/layout/ProfileSidebar.tsx`, `src/components/layout/PortfolioLayout.tsx`, `src/components/layout/index.ts`, `src/pages/HomePage.tsx`, `src/pages/ProjectsPage.tsx`, `src/pages/ExperiencePage.tsx`, `src/pages/SkillsPage.tsx`, `src/pages/CertificatesPage.tsx`, `src/routes/AppRoutes.tsx`, `src/components/command-palette/useCommands.ts`.
- Commit: `09a86b6` — `Build GitHub-style portfolio shell and tabs`.
- Checks: `npm run type-check` passed. `npm run lint` passed with 0 errors and the 2 known Fast Refresh warnings in `badge.tsx` and `button.tsx`. `git diff --check` passed before commit.

### 2026-12-19 21:43 +04 — Integrated every route and completed responsive browser QA
- What and why: Wrapped case-study, blog, blog-post and not-found pages in the shared profile layout; added Projects `ItemList` structured data; corrected the tab type used by the production TypeScript build; added all new routes to the sitemap; and updated `llms.txt`. Ran every required automated and browser check, including all 16 case studies at all three widths.
- Files: `src/components/layout/ProfileTabs.tsx`, `src/pages/ProjectsPage.tsx`, `src/pages/CaseStudyPage.tsx`, `src/pages/BlogPage.tsx`, `src/pages/BlogPostPage.tsx`, `src/pages/NotFoundPage.tsx`, `public/sitemap.xml`, `public/llms.txt`, `docs/redesign/CODEX_LOG.md`.
- Commit: `eb4d702` — `Integrate profile layout across portfolio routes` (implementation); this log is committed separately afterward.
- Checks: First combined run: type-check passed and lint had only the 2 known warnings, but build failed because `ProfileTabs` accessed the optional `end` property without narrowing. Fixed with an `in` check. Final `npm run lint`: 0 errors and only the 2 known warnings. Final `npm run type-check`: passed. Final `npm run build`: passed (2,209 modules transformed). Headless Chrome checked 69 route/width combinations: `/`, `/projects`, `/experience`, `/skills`, `/certificates`, `/blog`, all 16 `/projects/:slug` routes, and the not-found route, each at 1300px, 800px and 390px. The full 1.8-second route pass found no horizontal overflow or console errors. A faster cached rerun reported 68/69 ready within 350ms; `/projects/lapromed` was still between lazy fallback and page mount at that shorter sample, while it passed in the full wait. All discovered internal link targets returned successfully. Representative screenshots were inspected at the three widths; the overview was clean at 1300px, 800px and 390px. The product/browser UI surface was unavailable, so browser validation used local headless Chrome and DevTools instead.

### 2026-12-19 21:57 +04 — Added project platform selectors
- What and why: Added filter chips and search to the Projects tab so visitors can switch between All, Web Apps, Mobile Apps, Windows, Linux and E-commerce. Platform membership is derived from the existing project category, store links and technology list; no content data or claims were changed. Added a clear empty state and one-click reset.
- Files: `src/pages/ProjectsPage.tsx`, `docs/redesign/CODEX_LOG.md`.
- Commit: `dc3ade5` — `Add platform filters to projects` (implementation); this log update is committed separately afterward.
- Checks: `npm run lint` passed with 0 errors and the 2 known warnings. `npm run type-check` passed. `npm run build` passed (2,210 modules transformed). `git diff --check` passed.

### 2026-12-19 22:00 +04 — Updated Netcurb after its Google Play launch
- What and why: Replaced Netcurb’s outdated Android closed-testing status with its live Google Play availability, added the supplied Google Play store URL so the existing store-button component renders it on cards and the case study, and updated the overview/About/Experience and machine-readable `llms.txt` references. Kept Dualfon’s separate closed-testing status unchanged.
- Files: `src/data/projects.ts`, `src/data/caseStudies.ts`, `src/data/about.ts`, `src/data/experience.ts`, `public/llms.txt`, `docs/redesign/CODEX_LOG.md`.
- Commit: `e4dbe34` — `Update Netcurb Google Play availability` (implementation); this log update is committed separately afterward.
- Checks: Searched the source and `llms.txt` for stale Netcurb closed-testing wording; none remains. `npm run lint` passed with 0 errors and the 2 known warnings. `npm run type-check` passed. `npm run build` passed (2,210 modules transformed). `git diff --check` passed. The supplied Google Play page could not be opened directly by the web lookup service, so the launch status and exact package URL are recorded from the owner’s authoritative update.

## Decisions

- Counts in the top tabs are derived directly from `PROJECTS`, `EXPERIENCE`, `SKILLS`, the blog post loader and `CERTIFICATIONS`; Overview has no count because a count is not meaningful there.
- The profile stat labels the computed `stores`/`liveUrl` total as “live apps & sites” because the data includes both downloadable apps and deployed websites.
- Legacy `/#projects`, `/#experience`, `/#skills` and `/#certifications` hashes redirect to their new dedicated routes. `/#about`, `/#services`, `/#testimonials` and `/#contact` remain scroll targets on Overview.
- The existing brand colors and fonts remain unchanged; the GitHub-like direction is expressed through compact spacing, one-pixel borders, small radii, tab underlines and the two-column profile/content structure without GitHub branding.
- Project case-study content remains untouched; only its surrounding layout changed.
- The Projects selector uses platform-oriented labels requested by the owner. Windows includes Microsoft Store and Windows installer projects; Linux includes Linux store/download or technology entries; other groups use the existing project categories.

## Open questions / not done

- There are currently no published blog posts, so `/blog` was tested in its existing empty state and there was no real `/blog/:slug` URL to exercise. The route and page component remain in place.
- Certification years are still absent in the source data and were not invented or changed.
- No content wording, claims, package versions, resume files or workflows were changed.

## Final summary

- Branch: `redesign-github-style` (local only; not pushed). Latest implementation commit: `e4dbe34`; the log-only commit follows it.
- Local review URLs: `http://127.0.0.1:5173/`, `/projects`, `/experience`, `/skills`, `/blog`, `/certificates`, plus every `/projects/:slug` case study.
- Changed: site-wide profile tab bar with computed badges, responsive sticky profile column, GitHub-profile-style Overview, dedicated tab pages, platform/search selectors on Projects, current Netcurb Google Play availability and store link, shared shell for case studies/blog/404, command-palette routes, legacy-anchor handling, per-route SEO, Projects structured data, sitemap and `llms.txt`.
- Checks: lint (0 errors, 2 known warnings), type-check (pass), production build (pass), `git diff --check` (pass), 69 Chrome route/viewport combinations with no overflow or console errors on the full-wait pass, internal link-target check (no failures), and representative screenshot inspection at 1300px, 800px and 390px.
- Undo: switch away from this branch, then delete it with `git branch -D redesign-github-style` after review. No remote branch or deployment exists.
