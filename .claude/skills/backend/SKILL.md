---
name: backend
description: How to build the API and ML engine in backend/ with Python (FastAPI, SQLAlchemy, Alembic, Pydantic). Use when creating routes, services, ML or AI code, jobs, database access, AI/tool calls or tests in backend/.
---

# Backend (`backend/`): Python + FastAPI

Python is the default because most AI, ML and data libraries are in Python. If the project chose a Node.js
backend (recorded in `docs/decisions/`), apply the same structure and rules with TypeScript, zod and
Prisma or Drizzle.

## Stack

- **Python 3.12+**, managed with **uv** (lockfile committed).
- HTTP: **FastAPI** with **Pydantic v2** models for every request and response.
- Database: **PostgreSQL** via **SQLAlchemy 2** (async) with **Alembic** migrations (see the `database` skill).
- Data, ML and AI libraries: chosen for the project's problem; compare options and justify in
  `docs/decisions/`.
- Money and quantities that are priced: `decimal.Decimal`. Never `float` for money.
- Tests: pytest (unit + integration against a real PostgreSQL test database), httpx for API tests.
- API docs: FastAPI's OpenAPI at `/docs`, disabled or protected in production.
- Lint/format/type: ruff + mypy (strict on `domain/` and `services/`).
- Logs: structured JSON with a request id.

## Structure

```
backend/
  app/
    main.py           app setup: security headers, CORS allow-list, rate limits, error handler
    config.py         pydantic-settings; validates env at startup (fail fast)
    api/              routers: parse input, check permission, call a service
    services/         business logic
    domain/           deterministic calculations (totals, scores, rules, state machines) with exhaustive tests
    ml/               feature building, models, training and evaluation pipelines
    ai/               LLM client, prompts, tool definitions
    db/               models, repositories scoped by tenant, alembic/
    jobs/             background work (imports, training, batch AI runs)
  tests/
  notebooks/          exploration only; anything reused moves into app/
```

## Rules

- Routers stay thin; logic in services and domain modules that are easy to test.
- Every route: Pydantic-validated input, explicit role check, tenant-scoped data access, typed response model.
- Heavy work (imports, training, batch AI runs, simulations) runs in background jobs, never in the request.
- Reproducibility: fixed random seeds, recorded data versions, model parameters and metrics for every run.
- Notebooks never contain the only copy of logic used in the product.
- Config only from `config.py`; no `os.environ` elsewhere.

## Quality

- ruff, mypy and pytest pass in CI on every push.
- Deterministic domain functions have table-driven tests covering edge cases from the client brief.
