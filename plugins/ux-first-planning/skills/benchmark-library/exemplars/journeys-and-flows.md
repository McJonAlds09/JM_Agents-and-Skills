# Exemplar: User journeys, flows & effort budgets (04, 05)

**Sources:**
- B-PES (happy-path-audit, unhappy-paths, feature-brief)
- B-BMAD (rubric-ux, template-ux-epic)
- A-GOVUK-DS (question-pages, complete-multiple-tasks)

**Checked:** 2026-12-06

## What best-in-class versions contain
| ID | Element | Why it matters | Check | Seen in |
|----|---------|----------------|-------|---------|
| X-JNY-01 | **Start state and goal state** per journey ("signed-in engineer on Today list, no PM started" → "PM submitted, confirmation visible") | Makes the journey measurable | Both are stated and observable | B-PES happy-path-audit |
| X-JNY-02 | **A protagonist, steps, a climax (value moment) and a failure path** for every key flow | Covers emotion, value and failure | All four are present | B-BMAD rubric-ux |
| X-JNY-03 | **Effort counted per step**: clicks, fields, characters typed, screens, decisions, waits, context switches, scrolls | Turns "easy" into numbers | The step table has these columns | B-PES happy-path-audit |
| X-JNY-04 | **Task-time estimate** (Keystroke-Level Model: K 0.28 s, P 1.1 s, BB 0.2 s, H 0.4 s, M 1.35 s, plus waits) | Compares designs before building | A time estimate per journey | B-PES happy-path-audit |
| X-JNY-05 | **Effort budget** that becomes a test (it fails if exceeded) | Stops UX regressions | The budget is carried into 11 | B-PES feature-brief, flow-test |
| X-JNY-06 | **Unhappy-path sweep** per step: validation, server failure, empty/loading/slow, permission, expired session, double submit, refresh/back/deep link; **dead ends are always blockers** | Covers what users actually meet | Each step was checked against the list | B-PES unhappy-paths |
| X-JNY-07 | **States per surface**: cold load, empty, loading, focus, error, offline, permission-denied | Avoids happy-path-only mocks | Each screen has a states table | B-BMAD rubric-ux |
| X-JNY-08 | **Ask for information once**, and reuse or pre-fill what is known | Fewer fields, fewer errors | No repeated questions across a journey | A-GOVUK-DS question-pages |
| X-JNY-09 | **Long, multi-session work shown as a task list** with statuses (Not yet started / In progress / Completed / Cannot start yet) | Users can stop and resume | For tasks spanning sessions, statuses are defined | A-GOVUK-DS complete-multiple-tasks |
| X-JNY-10 | **Reduction ladder** applied before accepting effort: remove, default, defer, merge, change the input, shorten the route, remove waits, keyboard, remove context switches | A systematic way to cut effort | The reductions considered are listed | B-PES happy-path-audit |
| X-JNY-11 | **First-time vs returning paths** distinguished | Onboarding and empty states differ | Both noted where they differ | B-PES happy-path-audit |

## Biggest lessons
1. **Count the cost of a task**, then set a budget and test it. Without numbers, "simple" is an opinion.
2. **A dead end is always a blocker**, wherever it occurs.

## Map to our template
| Element | Our section | Status |
|---------|-------------|--------|
| X-JNY-01 | 04 Trigger / End state | covered |
| X-JNY-02 | 04 value moment ★ | covered (v1.1) |
| X-JNY-03, 04 | 04 per-step effort columns + KLM estimate | covered (v1.1) |
| X-JNY-06, 07 | 04 failure checklist; 06 states | covered |
| X-JNY-09 | 04 "spans several sessions?" → task list | covered (v1.1) |
| X-JNY-10 | 04 reductions considered | covered (v1.1) |
| X-JNY-11 | 04 first-time vs returning | covered (v1.1) |
