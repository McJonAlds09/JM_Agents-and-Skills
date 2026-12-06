---
description: Run the plan-reviewer on a plan or one deliverable and report findings. Usage - /plan-review <project-slug> [deliverable, e.g. 04]
argument-hint: <project-slug> [deliverable]
---

Run the plan-reviewer subagent on `docs/plan/$ARGUMENTS`. It scores against `.claude/skills/software-planning-framework/checklists.md`, updates `00-traceability.md` and writes a review file.

Then show:
- the verdict;
- the 3 fixes that matter most;
- whether the stage is Ready for gate or must be sent back.

Fix nothing unless the user asks.
