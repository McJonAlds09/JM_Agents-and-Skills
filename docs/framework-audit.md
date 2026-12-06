# Audit: Software Planning Framework vs. top GitHub planning repos

**Date:** 2026-12-06 · **Audited:** `.claude/skills/software-planning-framework/` + `.claude/agents/`

## Repos compared

Star counts come from GitHub search on the audit date. Each repo was cloned, and its templates and agent files were read.

| Repo | ★ | What it is | Strongest idea for us |
|------|---|-----------|------------------------|
| github/spec-kit | 154k | GitHub's spec-driven development kit: constitution → specify → clarify → plan → tasks → analyze → implement | `/clarify` (≤5 questions written back into the spec), `/analyze` (cross-document consistency check), checklists as "unit tests for requirements" |
| Fission-AI/OpenSpec | 76k | Spec-driven development built around change proposals | Delta specs (ADDED / MODIFIED / REMOVED requirements) for changing an approved spec |
| gsd-build/get-shit-done | 64k | Phased planning with context engineering | Locked decisions / "Claude's discretion" / deferred ideas; STATE.md for resuming; UI-SPEC copy contract; UAT log |
| bmad-code-org/BMAD-METHOD | 56k | Agile team of AI agents (Analyst, PM, UX, Architect, PO, Dev) | Review rubric per document type; trigger map (user motivations and fears); UX scaled by size of change; retrospective |
| obra/superpowers | — | Discipline skills for Claude Code | Brainstorm 2–3 approaches before choosing; bite-size plans; TDD; code review; evaluating the skills themselves |
| Trystan-SA/product-engineer-skills | 2k | UX skills for product engineers | Click/field budget per flow, enforced by tests; full unhappy-path checklist; kill criteria; adoption and launch review |

## What the framework already does better

None of the spec-driven development repos (spec-kit, OpenSpec, GSD) do the following, and BMAD does only parts:
- Usability testing on **wireframes before high-fidelity design**, with a pass threshold per task.
- A **state table for every screen** (empty, loading, error, success, too much data, offline), shared only with BMAD.
- An **explicit human gate after each stage**, owned by a named agent.
- **Trace IDs** from journey step to screen, acceptance criterion and test.
- An example from your own field (preventive maintenance and calibration of newborn screening instruments).

## Missing parts, ranked

### High: fix before first real use

| # | Gap | Seen in | Fix |
|---|-----|---------|-----|
| H1 | **Nothing checks consistency across documents.** Trace IDs are described, but no step confirms that every requirement has a journey, every step a screen, every screen an acceptance criterion, and every criterion a task and a test. | spec-kit `/analyze` | Add a `plan-reviewer` agent and a traceability matrix it fills before every gate. It reports orphans, duplicates and contradictions. |
| H2 | **No review rubric before a gate.** You are the only quality check, so weak documents reach you. | BMAD rubrics; spec-kit checklists | Add one checklist per document. The reviewer scores each one (strong / adequate / thin / broken) and lists the 3 fixes that matter most before you see it. |
| H3 | **No way to change an approved plan or add version-2 features.** The framework only covers a brand-new product. | OpenSpec delta specs | Add a `change-proposal` template: why, ADDED / MODIFIED / REMOVED requirements, journeys and screens affected, re-approval needed. |
| H4 | **The plan stops at release.** Nothing covers training, rollout, migrating existing spreadsheet data, measuring the success metric, or kill criteria. Training is part of your role. | product-engineer `adoption-plan`, `launch-review`, `instrument-feature`; BMAD launch and migration templates | Add a launch, training and adoption template: training plan and materials, rollout per hospital, data migration, what to measure, review date, kill or rework rule. |
| H5 | **Discovery depends on the user's memory.** There is no interview guide, no observation of the real workflow, and no review of existing tools. | product-engineer `user-interviews`; BMAD Analyst | Add a research plan to stage A: questions about past events rather than opinions, 3–5 users per role, a review of the spreadsheets or forms in use today, and evidence quotes recorded in 02. |

### Medium: makes the UX deep dive deeper

| # | Gap | Seen in | Fix |
|---|-----|---------|-----|
| M1 | Unhappy paths are thin (4 types). Missing: session expired, double submit, refresh/back mid-task, deep link, slow network, permission denied, dead ends. | product-engineer `unhappy-paths` | Expand the failure-path checklist in 04 and the states in 06. Any dead end blocks approval. |
| M2 | No click/field budget per task, only "≤ 3 taps to start". | product-engineer `feature-brief`, `flow-test` | Add a budget column to 04 (taps, fields, screens, time). QA turns each budget into an automated test. |
| M3 | No standards for interface text: error messages, confirmations, empty states, and English/Filipino wording. | GSD UI-SPEC copy contract; BMAD microcopy | Add a microcopy section to 06: tone, error format (what happened + what to do), glossary, languages. |
| M4 | No project principles file that every agent obeys (e.g. offline-first, Data Privacy Act, plain English, mobile first). | spec-kit constitution; BMAD project-context | Add a `00-principles.md` template that is read first. Each gate checks against it. |
| M5 | Solutions are not compared before one is chosen. | superpowers brainstorming | In 03 and 09, require 2–3 options with trade-offs and a recommendation before deciding. |
| M6 | Motivations and fears are not captured; journeys record only "thinks/feels". | BMAD trigger map | Add "what they want / what they fear / what triggers the task" per user in 02. |
| M7 | Developer tasks have no size or slicing rules. | spec-kit tasks (independently testable stories, parallel markers); superpowers writing-plans | Each milestone must be testable and demo-able on its own. Each task is small, names its files and its test, and marks what can run in parallel. |
| M8 | No code-review step between developer and QA. | superpowers, BMAD code review | Add a review step (existing reviewer skills or agents) before QA. |
| M9 | No resumable status file. The orchestrator writes a log, but the log has no template. | GSD STATE.md | Add `00-status.md`: current stage, gate states, last action, next step. |

### Low

| # | Gap | Seen in |
|---|-----|---------|
| L1 | No retrospective after each milestone or release. | BMAD, GSD |
| L2 | No explicit security review or production-readiness checklist beyond the system design and QA documents. | BMAD templates |
| L3 | Locked vs. builder's-discretion vs. deferred decisions exist only in 10. They should be recorded at every stage. | GSD context |
| L4 | **The skill itself is untested**: no dry run or evals yet. | superpowers writing-skills; BMAD `evals/` |

## Recommended order of fixes

1. H1 + H2: a reviewer agent, a traceability matrix and per-document checklists.
2. H4 + H5: launch/training/adoption, plus discovery research.
3. M1 + M2 + M3: unhappy paths, task budgets and microcopy, which make the UX deep dive stronger.
4. H3 + M4 + M9: change proposals, principles file and status file.
5. A dry run on a real idea (L4), then adjust.

## Fix status (applied 2026-12-06)

| Gap | Status | Where |
|-----|--------|-------|
| H1 Cross-document check | Done | `plan-reviewer` agent, `00-traceability.md`, `/plan-review` |
| H2 Review rubric before gates | Done | `checklists.md`, run before every gate |
| H3 Change process | Done | `CP-change-proposal.md`, `/plan-change` |
| H4 Launch, training, adoption | Done | `12-launch-training-adoption.md`, stage F, gate G6 |
| H5 Discovery research | Done | Research plan and interview guide in 02, evidence column |
| M1 Unhappy paths | Done | Failure-type checklist in 04 and the skill; dead ends block G2 |
| M2 Task budgets | Done | Budget per journey in 04; flow-budget tests in 11 |
| M3 Microcopy | Done | Microcopy and glossary in 06 |
| M4 Principles | Done | `00-principles.md` |
| M5 Options before decisions | Done | Options tables in 03 and 09; options column in the decision log |
| M6 Motivations and fears | Done | "What drives each user" in 02 |
| M7 Task slicing | Done | Slicing rules and task table in 10 |
| M8 Code review | Done | Required step in `/plan-build` and the developer agent |
| M9 Resumable status | Done | `00-status-and-decisions.md` |
| L1 Retrospective | Done | Section in 12 |
| L2 Production readiness | Done | Checklist in 11 |
| L3 Locked / discretion / deferred decisions | Done | Decision log in 00-status |
| L4 Dry run | **Open** | Run `/plan` on a real idea and adjust |

Design change: the orchestrator is now the `/plan` command instead of a subagent,
because Claude Code subagents can't start other subagents or pause for approval.
