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
- Commit: Pending — plan will be committed before implementation.
- Checks: `git status --short --branch` showed clean local `main` at `657f7ac`, one commit ahead of `origin/main`; confirmed the new branch was created locally. No application checks run yet.

## Decisions

_Choices the brief didn't make, and why._

## Open questions / not done

_Anything skipped, unsure, or that looked wrong in the content._

## Final summary

_Branch and last commit, local URLs to review, what changed, checks run, how to undo._
