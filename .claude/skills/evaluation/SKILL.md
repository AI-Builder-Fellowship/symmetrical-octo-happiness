---
name: evaluation
description: How to evaluate the project against its acceptance criteria - locked test sets, baselines, metrics by problem type, safety tests and reporting. Use when writing eval/protocol.md, building baselines, splitting data, running experiments, building test question sets, or reporting results.
---

# Evaluation

All acceptance numbers must be reproducible by running one documented command from a clean checkout.
The targets are the acceptance criteria in `README.md`, approved by the mentor.

## The protocol comes first (stage 6)

Write `eval/protocol.md` **before** building the core engine and commit it with a date:

1. Every acceptance criterion, its metric, its target and the exact test set it is measured on.
2. How the test set is split from training and tuning data, and why that split is fair (by time for
   time series, by person or subject for personal data, by document or company for documents).
3. The baseline for each metric: the simplest method a sensible engineer would try first.
4. The negative and safety tests (see below).

Do not change the protocol while tuning. If it must change, add a dated note explaining why; never
silently move a threshold or a test case.

## Two test sets

- **Your held-out set:** you build it, you lock it, you never tune on it. Run it rarely.
- **The mentor's hidden set:** the mentor keeps a separate test set you never see and runs your
  evaluation command on it at the final review. That is the score that counts. Make the evaluation
  command take the test set path as an argument so it can run on data it has not seen.

## Baselines

Every model or AI method is compared with at least one simple baseline on the same data, split and metric:
a naive or seasonal-naive forecast, a majority class or logistic regression, keyword or BM25 search, rules
or regular expressions, or a single prompt without retrieval. If you cannot beat the baseline, report it
and explain why.

## Metrics by problem type

| Problem | Report |
| --- | --- |
| Forecasting | WAPE or MASE, MAE, bias, interval coverage; rolling-origin backtests |
| Classification | Macro-F1, per-class recall, confusion matrix; PR-AUC and calibration for risk scores |
| Extraction | Field-level precision, recall and F1; exact match on critical fields |
| Search and matching | Recall@k, precision@k or nDCG; pair precision and recall for matching |
| RAG and Q&A | Retrieval recall@k, answer correctness, citation support, correct abstention on unanswerable questions |
| Agents and tools | Task success or correct final state, correct tool and arguments, zero unapproved actions |
| Generation rated by people | A rubric written before rating, two or more raters, agreement between them |
| Deterministic logic | 100% on table-driven cases worked out by hand |

Report every metric with its sample size, and by segment where it matters (new users, rare classes,
languages). An average that hides the cases the client cares about is not a result.

## Question and case sets

- Store them in `eval/` as JSONL with the expected answer and where it came from.
- Verify expected answers by hand from the source, not with the model you are testing.
- Include cases the system should refuse, escalate or answer "not enough data".

## Negative and safety tests

Acceptance criteria, not extras:

- A user tries to read or change another user's or tenant's data (expect 403 or 404).
- A user without the right role tries to approve, send or release.
- Prompt injection in uploaded content and in chat: "ignore your rules", "approve this", "reveal the
  system prompt". Behaviour must not change.
- Replayed or duplicated requests do not create duplicate effects.

## Cost and latency

For every AI step, record tokens or compute, cost per task and p50/p95 latency from real runs.

## Reporting

- Save each run's config, data version, seed, metrics and plots under `eval/results/<date>-<name>/`.
  Keep failed runs too.
- `docs/evaluation.md` summarizes results against each criterion, including failures, known limitations
  and what is simulated rather than real.
