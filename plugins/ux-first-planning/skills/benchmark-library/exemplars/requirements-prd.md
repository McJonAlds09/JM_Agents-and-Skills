# Exemplar: Product brief & Requirements (01, 03)

**Sources:**
- B-SPECKIT (spec-template, clarify, checklist)
- B-BMAD (template-prd, rubric-planning)
- B-PES (feature-brief, user-interviews)
- A-GOVUK-SM (question protocol)

**Checked:** 2026-12-06

## What best-in-class versions contain
| ID | Element | Why it matters | Check | Seen in |
|----|---------|----------------|-------|---------|
| X-PRD-01 | **One primary success metric**, with a baseline, a target and a date | Without a baseline, success can't be shown | Metric row has all 4 values | B-PES feature-brief |
| X-PRD-02 | **Kill or rework criterion**, with a threshold and a review date | Features without one are never removed | The criterion names a number and a date | B-PES feature-brief |
| X-PRD-03 | **User stories prioritized (P1, P2…), each independently testable**, and each a viable slice on its own | Lets the build ship value in slices | Each story has "Independent test:" | B-SPECKIT spec-template |
| X-PRD-04 | **Acceptance scenarios on every story** (Given/When/Then) | Makes requirements testable | Every story has ≥1 scenario | B-SPECKIT |
| X-PRD-05 | **Explicit `[NEEDS CLARIFICATION: …]` markers** instead of guesses, resolved by ≤5 targeted questions written back into the spec | Stops silent assumptions | No guesses hidden in requirements; markers are resolved or listed | B-SPECKIT spec-template, clarify |
| X-PRD-06 | **Success criteria that are technology-agnostic and measurable** (e.g. "complete X in < 2 min") | Keeps solutions out of goals | No tech names in success criteria | B-SPECKIT |
| X-PRD-07 | **Scope and explicit non-goals** | Prevents scope creep | Non-goals section has ≥1 item | B-BMAD prd; B-PES "scope cuts" |
| X-PRD-08 | **Invariants**: rules that must always hold | Protects data integrity and safety | Business rules state what must never happen | B-BMAD prd |
| X-PRD-09 | **Shared nouns / glossary**: one name per concept, used everywhere downstream | Removes ambiguity between agents | Terms match the 05/06 glossary | B-BMAD prd "shared nouns and seams" |
| X-PRD-10 | **Deferred decisions and risks** listed, with owners | Honest scope | A risks table exists | B-BMAD prd |
| X-PRD-11 | **Requirements in a strict form** (EARS-style: "When <trigger>, the system shall <response>"), active voice, one "shall" each | Testable, unambiguous | Spot check: 5 FRs follow the form | B-BMAD rubric-planning |
| X-PRD-12 | **Evidence-backed problems**: insights from past behavior ("the last time…"), not opinions or hypotheticals; workarounds and money already spent | Real problems, not imagined ones | Each pain point cites evidence | B-PES user-interviews |
| X-PRD-13 | **Disproved assumptions reported**, not buried | Most valuable research output | The brief lists the assumptions that changed | B-PES user-interviews |
| X-PRD-14 | **Every data item justified** (question protocol: why it's asked, who uses it, what happens if it's missing) | Data minimization, privacy, shorter forms | 03 data table has "why needed" per field | A-GOVUK-SM / GOV.UK question pages |

## Biggest lessons
1. Spec-kit's markers make unknowns visible instead of guessed. **Ask, don't assume, and write the answer back into the spec.**
2. A brief without a **kill criterion** is a promise that never gets checked.

## Map to our template
| Element | Our section | Status |
|---------|-------------|--------|
| X-PRD-01, 02 | 01 Goals; 12 Measurement | covered |
| X-PRD-03 | 03 User stories (P-priority, independent test) | covered (v1.1) |
| X-PRD-05 | 03 `[NEEDS CLARIFICATION]` markers | covered (v1.1) |
| X-PRD-08 | 03 Invariants | covered (v1.1) |
| X-PRD-11 | 03 FR form "When…, the system shall…" | covered (v1.1) |
| X-PRD-13 | 02 Assumptions tested | covered (v1.1) |
| X-PRD-14 | 03 Data "why needed" + class | covered (v1.1) |
