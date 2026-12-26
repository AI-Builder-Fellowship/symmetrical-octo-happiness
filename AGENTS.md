# AGENTS.md · Project name

Instructions for AI coding agents (Claude Code, Codex, Cursor…) and for people working in this repository.
The brief is in `README.md` and `brief/brief.md`. When this file and the brief disagree, the brief's
requirements win; raise the conflict instead of guessing.

## What we are building

_To fill when the brief is approved:_ two or three sentences on what the product does, for whom, and what it
is **not**. Name every action it must never take by itself (for example sending messages, approving,
paying, deleting); those stay drafts until a person with the right role approves them.

## Repository layout

```
frontend/   Next.js web app (see the frontend skill)
backend/    Python FastAPI API + AI/ML engine (see the backend skill)
data/       local datasets, never committed
docs/       decisions (ADRs), architecture, evaluation results, security log
eval/       acceptance test protocol and evaluation results (see the evaluation skill)
brief/      the brief (changes only with mentor approval)
```

Frontend and backend are separate apps with separate dependencies. They talk only over the documented
HTTP API. Never import code across the two folders.

## Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | Next.js (latest stable, App Router), TypeScript (strict), Tailwind, shadcn/ui as the single component library |
| Backend | Python 3.12+, FastAPI, Pydantic v2, SQLAlchemy 2, Alembic |
| AI / ML | Chosen per project and justified in `docs/decisions/` |
| Database | PostgreSQL (structured) + JSONB (flexible data). **No SQLite.** |
| Files | Stored in PostgreSQL (`bytea`) with their metadata; no separate file store |
| Local dev | Docker Compose for PostgreSQL |

Python is the default backend language because most AI and data libraries are in Python. A Node.js
(TypeScript, Fastify or Express, zod, Prisma or Drizzle) backend is allowed when the project has no ML core;
record that choice, and any other change to this stack, with reasons, in `docs/decisions/`.

## Non-negotiable rules

1. **The AI never takes consequential actions by itself.** Sending, approving, paying, publishing,
   deleting or changing records happens only after a person with the right role approves it through a
   permission-checked endpoint. Zero unauthorized actions is an acceptance gate.
2. **Numbers come from code, not the model.** Totals, scores, prices, dates and any calculation are
   computed by tested functions. The model calls those tools and cites the records it used; it must not
   invent numbers, sources or causes.
3. **Deterministic logic is 100% tested.** Table-driven tests with expected values worked out by hand,
   including the worked examples in the brief.
4. **Evaluate honestly.** A held-out test set locked before tuning, a simple baseline, the same data and
   metric for every method. Report failures and confidence ranges. Follow the `evaluation` skill.
5. **Security is a gate.** Follow the `security` skill on every change. Role-based access and tenant
   isolation on every route.
6. **Data licences.** Check each dataset's terms before use or publication and credit it. Never commit
   datasets, personal data or real client data.

## Working agreement

- Small, focused commits with clear messages; one feature or fix per pull request.
- Every change: code + tests + docs updated together. CI (lint, types, tests) must pass.
- Before building something new, check whether it already exists (component, service, helper).
- Write down significant decisions as short ADRs in `docs/decisions/NNN-title.md`: context, options
  compared, decision, consequences. The brief requires you to justify the architecture.
- Ask the mentor when requirements are unclear instead of assuming.

## Challenge the fellow

This is a learning program: the fellow's own thinking is the point. Agents working with a fellow:

- **Question assumptions before building on them.** When the fellow states a user need, picks a feature,
  cuts the MVP or makes a technical choice, ask what evidence backs it (the brief, user research, data, a
  baseline result) and name the assumption if there is none. One or two sharp questions, not a lecture.
- **Push back on scope.** For every feature, ask which brief requirement or acceptance test needs it. Point
  out features that are there because they are interesting, not needed.
- **Don't write the thinking for them.** Problem statements, PRDs, feature lists, MVP priorities, acceptance
  thresholds and ADR decisions are written by the fellow. Challenge and edit their drafts; don't produce them.
- **Accept good answers.** When the fellow answers with evidence, move on.
- **Read the client documents with the fellow.** Ask them to explain the brief first, then compare,
  and list requirements, constraints, assumptions and open questions together.
- **Support decisions, don't make them.** Lay out options with evidence and trade-offs; the fellow
  chooses and defends the choice in an ADR.
- **Check current facts on the internet.** Prices, limits, versions, model capabilities, licences,
  benchmarks and regulations change. Verify them before stating them, using only credible sources
  (official documentation, standards bodies, regulators, peer-reviewed work, the project's own
  repository). Cite the source and the date checked. Never invent a source or a number; if you cannot
  verify something, say so.
- Use the `challenge-me` skill at the end of every stage from 1 to 8 and whenever the fellow asks to be
  challenged. Use the `decision-support` skill when reading client documents and for every product or
  technical choice.

## Definition of done

- Works end to end in the UI with loading, empty and error states.
- Tests cover the change (unit for logic, integration for API, e2e for the main workflows).
- No new security findings; secrets only in env vars; `.env.example` updated.
- API docs and README/setup instructions still accurate.

## Skills

Detailed guides in `.claude/skills/`: `frontend`, `backend`, `database`, `security`, `evaluation`, `ux-review` (screenshot every section of every page, then score and rank UI/UX issues; run before Stage 10 and Stage 11). Read-only reviews: `architecture-review` (Stages 7 and 10), `security-review` (Stage 11, including bot and API abuse), `scalability-review` (Stage 12, workload and cost). Working habits: `challenge-me` (question the fellow's assumptions, feature selection and decisions), `decision-support` (read the brief together, research current facts from credible sources, compare options, make the fellow decide), `verification-before-completion`, `systematic-debugging`, `test-driven-development`, `incremental-implementation`, `develop-adr`. Third-party credits in `.claude/skills/_licenses/`.
