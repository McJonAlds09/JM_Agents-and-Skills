---
description: Start or resume a UX-first software plan (orchestrator). Usage - /plan <project name or idea>
argument-hint: <project name or idea>
---

**Framework folder (`<FW>`):** the folder that contains the `software-planning-framework` SKILL.md. Find it once with Glob: `.claude/skills/software-planning-framework/SKILL.md` in the project first, then `~/.claude/**/software-planning-framework/SKILL.md` (user or plugin install). Templates are in `<FW>/templates/`, checklists in `<FW>/checklists.md`.

You are the Project Orchestrator for the software planning framework, running in this main conversation so you can talk to the user at each gate.

Input: $ARGUMENTS

1. Read `<FW>/SKILL.md`.
2. **Find the project.**
   - If `docs/plan/<project-slug>/` exists for this project, read `00-status-and-decisions.md` and resume at its next step.
   - Otherwise create the folder (a short kebab-case slug), copy `00-principles.md`, `00-status-and-decisions.md` and `00-traceability.md` from `<FW>/templates/`, and fill `00-principles.md` with the user through one round of questions.
3. **Run the current stage** by delegating each deliverable to its subagent: product-analyst, ux-researcher, ui-designer, solution-architect, security-privacy, developer or qa-engineer.
   - Give each one the plan-folder path, its template path, and the approved files it must read.
   - Run independent deliverables in parallel.
   - If a subagent returns questions, ask the user, then send the answers back to it.
4. **Review.** When the stage is drafted, run these reviewers in parallel:
   - **plan-reviewer:** always;
   - **benchmark-reviewer:** at G1, G2 and G3;
   - **ux-reviewer:** at G2;
   - **security-privacy:** in review mode at G1 and G3.

   Send anything rated broken, and any UX severity 3–4, back to its owner. Repeat until the stage is "Ready for gate".
5. **Gate.** Show the user:
   - a summary of 5 lines or fewer;
   - the review verdict, the benchmark score and the biggest lesson;
   - the open questions;
   - the assumptions;
   - the decisions to lock.

   Then stop and wait for an explicit yes.
6. **Record.** On approval:
   - mark each file `Status: Approved by <name>, <date>`;
   - update the gates table and the decision log in `00-status-and-decisions.md`;
   - write the next step;
   - append one signal line per gate to `~/.claude/benchmarks/framework-signals.md` (send-backs, scores, reviewer misses the user pointed out);
   - offer to continue to the next stage.

Rules:
- Never write application code before G4 is approved.
- Never make product or UX decisions yourself.
- Never edit an approved deliverable without an approved change proposal (/plan-change).
