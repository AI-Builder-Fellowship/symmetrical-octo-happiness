# Project guide

Run this project the way a real product team would: understand the problem, check it can be done, write it
down, decide what the first version includes, then design, build, measure and ship. The 12 stages below
follow the milestones in `README.md`. Each stage says what to produce and where, gives **hints** (directions to
research, not answers) and says what the mentor checks before you move on.

| Stage | Weeks | Output |
| --- | --- | --- |
| 1 Problem discovery | 1 | `docs/01-problem.md` |
| 2 Feasibility research | 1–2 | `docs/02-feasibility.md`, `data/README.md` updated |
| 3 PRD | 2 | `docs/03-prd.md` |
| 4 Feature list | 2 | `docs/04-features.md` |
| 5 MVP priorities | 2 | `docs/05-mvp.md` |
| 6 Acceptance test plan | 2 | `eval/protocol.md` |
| 7 Architecture and decisions | 3 | `docs/architecture.md`, `docs/decisions/` |
| 8 Baselines and proof of concept | 3–4 | first results in `eval/results/` |
| 9 Core engine and business logic | 5–6 | tested domain code, first evaluation |
| 10 Integrated product | 7–8 | the main workflows working in the UI |
| 11 Held-out evaluation, security, usability | 9–10 | `docs/evaluation.md`, `docs/security.md` |
| 12 Deploy, cost and demo | 11–12 | live URL, `docs/cost.md`, demo |

---

## 1 · Problem discovery

**Goal:** understand how the users do the job today and what going wrong costs them. For your own
project, this stage also produces `brief/brief.md`, approved by the mentor.

**Hints**
- Talk to real users or the mentor acting as client. Prepare 10 to 15 questions before the first call:
  who does the job, how often, with which tools, what goes wrong, and what that costs (time, money, risk).
- Draw the current workflow as-is. Mark where time goes and where errors enter.
- Write the problem in the users' words, not in model words. "We miss urgent requests at night" is a
  problem; "we need a RAG pipeline" is not.
- Mark every statement as fact (with its source) or assumption.
- Pick 1 to 3 success measures the client cares about and say how you would measure each.

**Mentor checks:** a one-page problem statement, the workflow diagram, success measures with a way to
measure them.

## 2 · Feasibility research

**Goal:** prove, with evidence, that the data and techniques can meet the brief, or say what must change.

**Hints**
- Open the data before planning around it: size, format, missing values, label quality, licence, and how
  closely it resembles the client's real data. Record each source in `data/README.md`.
- Name what the data cannot show and what that means for your results.
- Run a one-day spike: the simplest baseline and one stronger method on a small sample, scored with the
  metric you plan to use. If the baseline already meets the target, rethink the problem.
- Survey options, do not pick yet: note what each needs, what it costs and how long it takes.
- End with a verdict: go, go with a changed scope, or stop, with reasons.

**Mentor checks:** dataset inventory (source, size, format, licence, limits), spike results, verdict.

## 3 · PRD (product requirements document)

**Goal:** one document everyone can build and test against.

**Hints**
- Sections: problem, users and their jobs, goals, non-goals, functional requirements, non-functional
  requirements (speed, security, availability, cost), assumptions, risks, open questions.
- Non-goals matter as much as goals. Name the actions the system will never take by itself.
- Every requirement gets a measurable acceptance criterion. "Handles urgent requests" is not testable;
  "escalates 100% of the 40 labelled emergency messages to on-call staff within 2 minutes" is.
- Turn any worked example in the brief into an acceptance test.

**Mentor checks:** every brief requirement appears with a testable criterion; non-goals are explicit.

## 4 · Feature list

**Goal:** the full product on paper, before cutting.

**Hints**
- Write user stories per user: "As a <user> I want <capability> so that <reason>."
- Cover the whole journey: getting data in, validation, the core AI step, review and approval, outputs,
  audit, settings, roles.
- Add the unglamorous ones: bad input, missing data, a provider outage, a user without permission.

**Mentor checks:** a complete list grouped by area, each story with a user and a reason.

## 5 · MVP priorities

**Goal:** the smallest version that proves the core value, and a written list of what waits.

**Hints**
- Use MoSCoW (must, should, could, won't) or RICE (reach, impact, confidence, effort). Show the scoring.
- A must-have proves the core chain end to end: data in → AI step → human review → useful output.
- Anything that only polishes that chain is a should or could. Say why each item waits.
- Check the must-haves against the acceptance criteria: each criterion needs at least one must-have.

**Mentor checks:** a ranked backlog, the MVP line drawn, reasons for what is cut.

## 6 · Acceptance test plan

**Goal:** decide how you will prove each criterion before you build, so results cannot be tuned to fit.

**Hints**
- Lock the held-out test set now and commit the declaration with a date.
- For each metric: the test set, the baseline, the target and how it is computed.
- Write how expected answers are verified (by hand, from the source, not by the model under test).
- Plan the security, permission and prompt-injection tests now; they are acceptance criteria too.
- Make the evaluation one command that takes the test set path as an argument: the mentor runs it on a
  hidden set at the final review.
- Follow `.claude/skills/evaluation/SKILL.md`.

**Mentor checks:** `eval/protocol.md` committed with locked splits and a method per metric.

## 7 · Architecture and decisions

**Goal:** a design that meets the PRD, with each major choice compared and justified.

**Hints**
- Draw the components and data flow from input to output, including the AI step and its tools.
- Decisions worth an ADR each: model or method family; LLM provider; batch vs on demand; how outputs and
  their versions are stored; how the AI reads data (tools, retrieval).
- Ask for each option: does it meet the criterion, what does it cost to run, how hard is it to test?
- Design approvals as a state machine (draft → approved → rejected) enforced on the server.
- Use the `decision-support` skill for each choice, then run the `architecture-review` skill on your design
  and fix what it finds before the mentor review.

**Mentor checks:** architecture diagram, 3 or more ADRs with real comparisons, the approval flow.

## 8 · Baselines and proof of concept

**Goal:** a measured starting point and one thin slice working end to end.

**Hints**
- Baselines first. Every later method must beat them on the same split and metric.
- Move notebook code into the backend package as soon as it works once.
- The thin slice: one input → the core AI step → shown on a page. Ugly is fine.

**Mentor checks:** baseline metrics in `eval/results/`, the slice demonstrated.

## 9 · Core engine and business logic

**Goal:** the parts that must be exactly right, built and tested.

**Hints**
- Deterministic logic (calculations, rules, state transitions) is pure functions with table-driven tests.
  Work the brief's examples by hand first.
- Compare the simple approach with the clever one and show the difference on your held-out set.
- Make runs reproducible: same seed and data version, same result.
- Show uncertainty: ranges, confidence or "needs review", not false precision.

**Mentor checks:** domain tests passing, first comparison against baseline.

## 10 · Integrated product

**Goal:** the main workflows usable by every user type in the browser.

**Hints**
- Show errors users can fix, not stack traces.
- Every AI output shows its why: the sources, records or calculation behind it.
- The AI reads data only through tools and cites what it used.
- Build approvals and the audit log before dashboard polish.
- Run the `architecture-review` skill again: does the built system still match `docs/architecture.md`?

**Mentor checks:** a demo of the main workflow end to end, with roles enforced.

## 11 · Held-out evaluation, security and usability

**Goal:** the honest result on data you never tuned on, and a secure system.

**Hints**
- Run the locked test once, report every metric with its sample size and range, and keep failures in.
- Failure analysis: group the worst cases and say what would help.
- Run the security skill's checks: cross-tenant access, a user without the right role trying to approve,
  prompt injection, dependency and secret scans.
- Run the `security-review` skill, including its bot, API abuse and cost-exhaustion section, and summarise
  the findings in `docs/security.md`.
- Ask two or three people outside the project to complete the main task and time them.

**Mentor checks:** `docs/evaluation.md` against every criterion, `docs/security.md` with no open critical or
high findings.

## 12 · Deploy, cost and demo

**Goal:** a live MVP the client could try, its running cost, and a clear demo.

**Hints**
- Deploy frontend, backend and database with secrets in the host's secret store.
- Cost model per month at 10, 100 and 1,000 users: hosting, database, storage, compute and AI calls per
  task. Show your assumptions. The `scalability-review` skill builds the workload and cost model with you.
- The README must get a stranger running locally in under 30 minutes.
- Demo on data the audience has not seen, and show one failure honestly.
- Record a 3 to 5 minute value demo, not a feature tour, following [`docs/demo.md`](demo.md). Host it
  on YouTube (unlisted) or Loom, link it in the README and in stage 12 of your progress tracker.

**Mentor checks:** live URL, `docs/cost.md`, README test by someone else, the demo video (`docs/demo.md`).

---

## Traps seen in projects like this

- Tuning on the test set by accident (random splits on time series or per-person data leak the answer).
- Reporting one average that hides the cases the client cares about.
- Letting the model state numbers or facts instead of reading them from code and data.
- Building the problem you find interesting instead of the one the users have.
- Spending weeks on dashboard looks before approvals and audit work.
