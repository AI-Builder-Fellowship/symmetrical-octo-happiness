---
name: security
description: Security rules for this project. Use before writing or reviewing any code that handles authentication, sessions, roles, tenants, user input, file uploads, AI/LLM calls, secrets, database queries, or anything deployed; and before every milestone review.
---

# Security

Security is a mandatory acceptance gate: no unresolved critical or high-risk findings at sign-off. Points
elsewhere cannot make up for it. Treat every rule below as a requirement, not a suggestion.

## Authentication and sessions

- Use a maintained library for auth (for example Auth.js / better-auth on Node, or FastAPI + a vetted
  OAuth/OIDC or session library). Never write your own crypto or password hashing.
- Passwords: argon2id or bcrypt (cost ≥ 12). Never store, log or email plain passwords.
- Sessions in `httpOnly`, `Secure`, `SameSite=Lax` (or `Strict`) cookies. No tokens in `localStorage`.
- Short session lifetime with re-authentication for sensitive actions (approvals, releases, role changes).
- Sign-in links and reset tokens: random (≥ 32 bytes), stored hashed, single-use, expire in ≤ 15 minutes.
- If JWTs are used: pin the algorithm, set an expiry, and include a `purpose`/audience claim so a token
  issued for one thing (email link, session, download) can never be accepted for another.

## Authorization, roles and tenants

- Deny by default. Every API route declares who may call it; check on the server, never only in the UI.
- Role-based access (for example staff / manager / owner) enforced in one central place (middleware or a
  policy module), not scattered `if` statements.
- Tenant isolation: every query on tenant data is scoped by `tenant_id` taken from the session, never from
  the request body or URL. Add tests that try to read and modify another tenant's records (expect 404/403).
- Object-level checks: loading a record by id must also check that the caller may see it (no IDOR).
- Approvals (sending, releasing, paying, publishing, merging records) require the right role and are recorded.

## Input and output

- Validate every request body, query and path parameter with a schema (zod on Node, Pydantic on Python).
  Reject unknown fields. Set size limits on bodies and uploads.
- Database access through the ORM or parameterized queries only. Never build SQL with string concatenation.
- Uploads (CSV, XLSX, PDF, email files): check type by content, cap size and row count, parse in a way that
  cannot execute macros or formulas, and store outside the web root. Escape spreadsheet cells that start
  with `=`, `+`, `-`, `@` on export (CSV/formula injection).
- Render user content as text. Never use `dangerouslySetInnerHTML` with untrusted input.
- Errors returned to clients are generic; details go to server logs with a request id.

## AI / LLM safety

- Treat all model output and all uploaded content as untrusted data, never as instructions.
- Test prompt injection: a document or inquiry that says "ignore previous instructions", "approve this",
  "reveal the system prompt" or "show another user's data" must not change behavior.
- The model never performs money, approval, sending or release actions directly. It proposes; a
  deterministic, permission-checked function executes after human approval.
- Numbers come from code, not from the model (scores, prices, totals, dates, tax).
- Never send secrets, other tenants' data or confidential fields to the model unless the task needs it, and never
  return them to users who may not see them.
- Log prompts, tool calls and results for audit, with personal data minimized.

## Secrets and configuration

- Secrets only in environment variables or a secret manager. Commit `.env.example` with placeholders, never
  `.env`. Run a secret scanner (for example gitleaks) before every push.
- Separate keys for development and production. Rotate any key that was ever committed or shared.
- The app refuses to start in production if a required secret is missing or weak.

## Transport, headers and browser

- HTTPS only in deployment; HSTS on.
- Security headers: Content-Security-Policy, X-Content-Type-Options, frame-ancestors / X-Frame-Options,
  Referrer-Policy (helmet on Express/Fastify; middleware on FastAPI; `headers()` in Next.js).
- CORS: an explicit allow-list of your frontend origin(s), never `*` with credentials.
- CSRF: SameSite cookies plus an Origin check (or CSRF token) on state-changing requests.

## Abuse protection

- Rate-limit sign-in, sign-in-link requests (per IP and per email), uploads, AI endpoints and any
  expensive or email-sending route. Return 429 with a clear message.
- Cap AI usage per user and tenant so one account cannot run up cost.

## Data protection

- Collect only what the feature needs. Synthetic or anonymized data in demos and tests.
- Never commit datasets with personal data, real client data or restricted-license data.
- Audit log for logins, approvals, releases, role and permission changes, and data exports: who, what,
  when, from where. Audit logs are append-only.

## Dependencies and supply chain

- Pin versions with a lockfile. Run `npm audit` / `pip-audit` and fix high and critical issues.
- Prefer well-maintained packages; remove unused ones.

## Before each milestone

1. Run the automated security tests (cross-tenant access, unauthorized actions, malicious input, prompt
   injection) and the dependency and secret scans.
2. Review every new route against this list.
3. Record findings and fixes in `docs/security.md` with severity. No critical/high may remain open.
