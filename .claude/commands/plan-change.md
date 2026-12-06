---
description: Propose a change to an approved plan or a version-2 feature, via a change proposal. Usage - /plan-change <project-slug> <what should change>
argument-hint: <project-slug> <change>
---

Follow "Changing an Approved Plan" in `.claude/skills/software-planning-framework/SKILL.md`. Input: $ARGUMENTS

1. Create `docs/plan/<project-slug>/changes/CP-<next nnn>-<slug>.md` from `.claude/skills/software-planning-framework/templates/CP-change-proposal.md`.
2. Fill it in:
   - why the change is needed;
   - the ADDED, MODIFIED and REMOVED IDs;
   - the impact on each deliverable;
   - the options considered;
   - whether usability needs re-testing.
3. Show the user the proposal and wait for approval.
4. On approval:
   - have the owner subagents update the affected deliverables;
   - run the plan-reviewer;
   - log the change in `00-status-and-decisions.md`.
