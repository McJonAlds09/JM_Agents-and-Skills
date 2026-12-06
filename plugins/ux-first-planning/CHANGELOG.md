# Changelog: ux-first-planning

## 1.2.0 (2026-12-06)
- Added `/skill-improve [skill]`, which auto-improves a skill (default web-app-dev-framework) using the improvement loop: scenario evals, a check of facts and prices, benchmarking, approval, re-test, and a versioned zip for claude.ai.
- Added `evals/skills/web-app-dev-framework.md`: 10 scenarios, including the patient-data gate (must never fail) and offline field use.
- Added `docs/USER-GUIDE.md` (in the repo).

## 1.1.0 (2026-12-06): Benchmarking and continuous improvement
**Added**
- `benchmark-library` skill: graded source registry (tiers A–D, licences), 5 exemplar cards and 5 pattern cards distilled from GOV.UK Design System, spec-kit, BMAD, OpenSpec, GSD, product-engineer-skills and superpowers; a screenshot capture script; a local library for paid and private sources (`~/.claude/benchmarks/`).
- `framework-improvement` skill: Capture → Measure → Benchmark → Propose → Test → Release → Learn loop, signals, scorecard, FW-CP template, semver rules.
- Agents: `ux-reviewer` (heuristics, WCAG 2.2, pattern conformance), `benchmark-reviewer` (gap table and score against the library), `library-curator` (screenshots, repos and documents to cards).
- Commands: `/plan-benchmark`, `/library-add`, `/framework-eval`, `/framework-improve`.
- `evals/fixture-01-parts-request`: 15 planted defects with an answer key.

**Changed (FW-CP-001, from the benchmark gap maps)**
- 02: assumptions tested and disproved.
- 03: FR form "When…, the system shall…", `[NEEDS CLARIFICATION]` markers, prioritized and independently testable stories, invariants, data "why needed" and class.
- 04: start and goal state, per-step effort counts, value moment, KLM time estimate, reductions considered, first-time vs returning, multi-session task list.
- 06: error message catalogue; check-answers and confirmation rules.
- 07: rewritten (decision, research questions, participants, scenario tasks, moderator script, ease score, note grid, ranked issues, what worked).
- 11: UAT session status and verbatim responses. 12: "trust the data first" review order. 00: amendment log.
- `/plan` runs benchmark-reviewer (G1–G3), ux-reviewer (G2) and security review (G1, G3) with plan-reviewer, and logs signals.

**Not yet verified:** the eval has not been run on this version. Run `/framework-eval` to set the baseline.

## 1.0.0 (2026-12-06)
- Initial plugin: planning framework skill (stages A–F, gates G1–G6), templates 00–12, 09a security, change proposals, 8 agents, 6 commands.
