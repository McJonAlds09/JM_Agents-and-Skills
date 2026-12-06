# Framework Evals

Each fixture is a small plan with planted defects. The reviewers see only `plan/`.
The answer key in `_answers/` is read only by the scorer (`/framework-eval`).

| Fixture | Scenario | Planted defects | Covers |
|---------|----------|-----------------|--------|
| fixture-01-parts-request | Hospital lab requests spare parts / consumables from the service company | 15 | 01, 03, 04, 06, 08, 09a |

**Scoring**
- Recall = planted defects caught ÷ planted defects.
- Precision = valid findings ÷ all findings (judge each one by hand).
- Record the results in `improvement/scorecard.md`.

**Add a fixture** whenever a defect escapes to QA or production in a real project: write a minimal plan that contains it, and add it to a new answer key.
