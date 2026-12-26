---
name: ux-review
description: "How to review the UI and UX of frontend/ like a senior product designer: screenshot every section of every page at phone, tablet and laptop widths, score each page against a weighted rubric, rank issues P0 to P3 with evidence, run accessibility checks, and write docs/ux-review.md. Use when asked to review, audit or critique the UI/UX, before submitting Stage 10 (integrated product) or Stage 11 (usability), or after a big UI change."
---

# UX review

> **Rule 1: screenshot every section of every page before judging anything.**
> Run the app, list every route, and capture **each section of each page separately**
> (every `<header>`, `<nav>`, `<main>` region, `<section>`, `<aside>`, `<form>`, table,
> dialog and `<footer>`), plus one full-page shot, at **390px (phone), 768px (tablet)
> and 1280px (laptop)**, in each state you can reach (empty, loading, error, filled).
> Use `capture.mjs` in this folder. Every finding in the report must point to one of
> these screenshot files. Never review from memory, from code alone or from a single
> desktop screenshot.

Write findings in plain language. A finding without a screenshot is an opinion; mark it **not verified**.

## Step 1. Capture

1. Start the app (`docker compose up` or `npm run dev` in `frontend/`) and seed realistic data, including one empty account.
2. List every route in `frontend/app/**/page.tsx` and every state worth seeing (empty, loading, error, long text, many rows, signed out, each role).
3. Write them into `docs/ux-review/routes.json`:

```json
{
  "baseUrl": "http://localhost:3000",
  "cookies": [{ "name": "session", "value": "env:UX_SESSION", "domain": "localhost", "path": "/" }],
  "pages": [
    { "name": "home", "path": "/" },
    { "name": "projects-empty", "path": "/projects", "note": "empty account" }
  ]
}
```

   `env:UX_SESSION` reads a test account's session cookie from the environment (`UX_SESSION=... node …`), so no token is ever written to the file. Use **test accounts and test data only**; never real users' data or production tokens.
4. Run:

```bash
# once, from the repo root
(cd frontend && npm i -D playwright@1.49.1 && npx playwright install chromium)
# every review, from the repo root
node .claude/skills/ux-review/capture.mjs docs/ux-review/routes.json docs/ux-review/shots
```

   It saves `shots/<page>/<width>/00-full.png` and one file per section (`01-header.png`, `02-nav.png`, `03-section-projects.png`, …), plus `shots/index.md` listing every file with the section's heading.
5. Open the screenshots and look at every one. If a section was missed (no landmark or `<section>`), add `data-ux-section="name"` to it in the code and capture again.

## Step 2. Understand each page before scoring

For every page, write one line each:

- **Purpose**: why would this user come here?
- **Discoverability**: can they see the main thing and the main action without scrolling or hunting?
- **Efficiency**: what reading, scrolling, clicks or decisions are wasted?
- **Confidence**: do they know where they stand and what happens next (saved, waiting, failed, done)?

Then list the users (from `brief/` and `docs/03-prd.md`) and their main job. Judge pages against those jobs, not against taste.

## Step 3. Score each page (0 to 10 per criterion)

| ID | Criterion | Weight | Look for |
| --- | --- | --- | --- |
| C1 | Task effectiveness | 20% | Clear primary action, no extra steps, the main job is first on screen |
| C2 | Information architecture | 15% | Nav labels, grouping, one home per thing, no duplicated sections |
| C3 | System status and workflow | 15% | Empty, loading, saving, waiting, error, done states are shown and accurate |
| C4 | Visual hierarchy and layout | 10% | Most important thing is most prominent; reading order; use of space |
| C5 | Consistency | 10% | Same component looks and behaves the same; one word per concept |
| C6 | Content clarity | 10% | Short, plain, actionable copy; dates with time zones; helpful empty states |
| C7 | Accessibility and error prevention | 10% | Contrast, labels, keyboard, focus, validation, no private data exposed |
| C8 | Mobile | 5% | No overflow at 390px, touch targets 44px, sticky bars don't hide fields |
| C9 | Visual craft | 5% | Looks deliberate: not every block a card, no decorative icon boxes, one accent colour |

Page score = sum(weight × rating) / sum(weights of criteria you could check). Mark what you could not check as **not verified** and report the coverage (for example "score 6.2, 80% of criteria checked"). Scale: 1-2 broken, 3-4 works but structurally wrong, 5-6 usable but inefficient, 7-8 polished, 9-10 refined and tested with users.

Signs of a "generated" look to call out: every section in an identical white card, an icon in a pale square on every heading, many same-weight blue buttons, uppercase letter-spaced labels everywhere, one narrow column for every page type, empty states that only say "nothing here".

## Step 4. Rank every issue

Score each issue 1 to 5 on **impact** (40%), **frequency** (25%), **risk** of wrong outcomes or loss (20%) and **dependency**, meaning other fixes need it first (15%).

| Weighted | Priority |
| --- | --- |
| ≥ 4.0 | P0 fix before the stage is submitted |
| 3.0 to 3.9 | P1 fix this milestone |
| 2.0 to 2.9 | P2 polish |
| < 2.0 | P3 later |

Privacy leaks, security problems, broken core flows and accessibility blockers are **P0 regardless of score**. Priority is not effort: a one-line wrong status can be P0.

## Step 5. Evidence table

For every page:

| Page | Criterion | Screenshot | What I looked at | Observation | Fix | Priority | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| projects | C1 | `shots/projects/1280/03-section-list.png` | First actionable content | Help text and meetings come before the project list | Move the list first; link help | P1 | High |

Then compare across pages: the same information or component shown in several places (fine as a summary, wrong as a full copy), inconsistent words for one thing, different button styles for the same action.

## Step 6. Accessibility checks (do them, don't guess)

- Run axe on each page: `npx -y @axe-core/cli@4.10.1 <url>` and record violations.
- Tab through each page: everything reachable, visible focus, logical order, dialogs trap and return focus.
- Icon-only buttons have accessible names; inputs have labels; errors are announced in text, not only colour.
- Text contrast at least 4.5:1 (3:1 for large text and controls). Measure, don't eyeball.
- Zoom to 200%: nothing cut off.

## Step 7. Write `docs/ux-review.md`

1. Date, commit, widths and states covered, link to `docs/ux-review/shots/index.md`.
2. Top 10 issues across the app, ranked, each with its screenshot.
3. Per page: score with coverage, what works, what's wrong, fixes in priority order, the one primary action.
4. Navigation and structure suggestions, if the problems are structural.
5. **Not verified**: what static screenshots and automated checks cannot prove (real user understanding, slow networks, real phones, screen readers) and how to test it: 3 to 5 people, scenario tasks such as "you just signed up, show me how you'd start", measuring completion, first click and time.
6. Strongest vs weakest recommendations: fixes for observed problems first; new features only with evidence of need.

Link `docs/ux-review.md` as evidence when submitting Stage 10 and Stage 11. Re-run the review after fixing P0 and P1 issues and keep the old report as `docs/ux-review-<date>.md` so progress is visible.

## Don'ts

- Don't restyle before fixing structure: put the user's main job first, then polish.
- Don't add gradients, glass effects, illustrations or animation to fix a "plain" look.
- Don't score what you didn't see. Don't paste real personal data into screenshots you commit; use seeded test data.
