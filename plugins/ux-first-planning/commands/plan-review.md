---
description: Run the plan-reviewer on a plan or one deliverable and report findings. Usage - /plan-review <project-slug> [deliverable, e.g. 04]
argument-hint: <project-slug> [deliverable]
---

**Framework folder (`<FW>`):** the folder that contains the `software-planning-framework` SKILL.md. Find it once with Glob: `.claude/skills/software-planning-framework/SKILL.md` in the project first, then `~/.claude/**/software-planning-framework/SKILL.md` (user or plugin install). Templates are in `<FW>/templates/`, checklists in `<FW>/checklists.md`.

Run the plan-reviewer subagent on `docs/plan/$ARGUMENTS`. It scores against `<FW>/checklists.md`, updates `00-traceability.md` and writes a review file.

Then show:
- the verdict;
- the 3 fixes that matter most;
- whether the stage is Ready for gate or must be sent back.

Fix nothing unless the user asks.
