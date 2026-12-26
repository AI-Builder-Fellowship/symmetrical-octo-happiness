---
name: database
description: Data storage rules - PostgreSQL for structured data, JSONB for flexible data, pgvector for embeddings, and where files are stored. Use when designing tables, migrations, queries, or deciding where any data should live.
---

# Database and storage

## Where data lives

| Data | Store |
| --- | --- |
| Structured records (users, tenants, core business records, approvals, audit log) | **PostgreSQL** tables |
| Flexible or semi-structured data (raw import rows, model parameters, extracted fields, AI tool traces, settings) | **PostgreSQL `JSONB`** columns |
| Embeddings for search / RAG | **PostgreSQL + pgvector** |
| Files (uploads, generated PDFs, exports) | **PostgreSQL `bytea`** in a `files` table (name, content type, size, SHA-256, owner/tenant); limit uploads to `MAX_UPLOAD_MB` and stream downloads through a permission-checked endpoint |
| Cache, rate-limit counters, job queues (only if needed) | Redis |

- **No SQLite**, not even for local development: develop against PostgreSQL (Docker) so behavior matches
  production.
- No separate NoSQL database. JSONB covers flexible data with indexing (`GIN`) and keeps one system to
  secure, back up and query.

## Rules

- PostgreSQL 16 or newer, run locally with Docker Compose.
- Every schema change is a migration in version control (Prisma/Drizzle migrations on Node, Alembic on
  Python). Never edit the database by hand.
- Every tenant-owned table has `tenant_id` (indexed, NOT NULL) and every query filters on it.
- Use `NUMERIC` (decimal) for money and quantities that are summed or priced. Never floating point for money.
- Use `timestamptz` and store UTC. Convert to the user's timezone only for display.
- Primary keys: UUIDs (v7 if available) for anything exposed in URLs.
- Constraints in the database, not only in code: NOT NULL, foreign keys, unique, CHECK (for example
  `quantity >= 0`).
- Index foreign keys and the columns you filter or sort on. Check slow queries with `EXPLAIN ANALYZE`.
- Soft-delete or archive business records that are referenced by approvals or history; never lose audit data.
- Seed scripts create synthetic demo data only.
- The app connects with a least-privilege database user (no superuser, no DDL rights at runtime).
- Backups: document how to back up and restore, and test a restore once.
