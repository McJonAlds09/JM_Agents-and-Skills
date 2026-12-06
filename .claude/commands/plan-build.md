---
description: Build the next approved milestone - developer, then code review, then QA. Usage - /plan-build <project-slug> [milestone]
argument-hint: <project-slug> [milestone]
---

Input: $ARGUMENTS

1. Check that G4 is approved in `docs/plan/<project-slug>/00-status-and-decisions.md`. If it isn't, stop and say what's missing.
2. Pick the milestone named in the input, or the next unbuilt milestone in `10-roadmap-and-handoff.md`.
3. Run the developer subagent on that milestone. It works test-first.
4. Review the changed code with the code-review skill (if available) and `/security-review`, run the dependency and secret scans, and have the developer fix the findings.
5. Run the qa-engineer subagent on the milestone.
6. Update the status file and report:
   - which AC pass;
   - which defects are open;
   - the next milestone.
