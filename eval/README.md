# Evaluation

How each acceptance criterion in the brief is measured. Rules: `../.claude/skills/evaluation/SKILL.md`.

| Path | What goes there |
| --- | --- |
| `protocol.md` | Written in stage 6, before building: locked test split, method per metric, baselines. Commit it with a date and do not change it while tuning. |
| `results/<date>-<name>/` | One folder per run: config, data version, seed, metrics and plots. Keep failed runs too. |

Every result here must be reproducible with one documented command from a clean checkout.
