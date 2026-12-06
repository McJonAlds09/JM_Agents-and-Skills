# Exemplar: Plan quality process (reviews, gates, traceability)

**Sources:**
- B-SPECKIT (analyze, checklist, clarify, constitution)
- B-BMAD (rubrics, retrospective)
- B-OPENSPEC (delta specs)
- B-SUPERPOWERS (writing-skills evals)

**Checked:** 2026-12-06

| ID | Element | Check | Seen in |
|----|---------|-------|---------|
| X-PQ-01 | **Cross-document analysis passes**: duplication, ambiguity, underspecification, principle alignment, coverage gaps, inconsistency, each with a severity | Reviewer reports all 6 categories | B-SPECKIT analyze |
| X-PQ-02 | **Checklists are "unit tests for English"**: they test whether the requirements are complete, clear and consistent, not whether the code works | Checklist items ask "Is X defined/quantified?" | B-SPECKIT checklist |
| X-PQ-03 | **Reviewer verdict format**: a two-sentence verdict, the 3 fixes that matter most, then findings by dimension with severity, location and fix | Format used | B-BMAD rubrics |
| X-PQ-04 | **A principles document (constitution) that has a version**, with amendments recorded | Version and amendment log | B-SPECKIT constitution |
| X-PQ-05 | **Delta changes** (ADDED/MODIFIED/REMOVED) for any change to an approved spec | Change proposals use deltas | B-OPENSPEC |
| X-PQ-06 | **The framework is tested like code**: fixtures with known defects, and a check that reviewers catch them, re-run after every framework change | An eval suite exists | B-SUPERPOWERS writing-skills; B-BMAD evals/ |
| X-PQ-07 | **Retrospective with sourced findings and action items** after each epic or milestone | Retro links to evidence | B-BMAD retrospective |

## Map to our framework
| Element | Status |
|---------|--------|
| X-PQ-01–05, 07 | covered (plan-reviewer, checklists, 00-principles, CP template, 12 retro) |
| X-PQ-04 | covered (v1.1 amendment log) |
| X-PQ-06 | **added in v1.1** (evals/) |
