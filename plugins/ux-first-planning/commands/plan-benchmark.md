---
description: Benchmark a plan (or one deliverable) against best-in-class work in the benchmark library; UX deliverables also get an expert UX review. Usage - /plan-benchmark <project-slug> [deliverable, e.g. 04]
argument-hint: <project-slug> [deliverable]
---

Input: $ARGUMENTS

1. Run the **benchmark-reviewer** subagent on `docs/plan/<project-slug>/` (or only the named deliverable).
2. If any of 04, 05, 06 or 07 is in scope, run the **ux-reviewer** subagent at the same time.
3. Show the user:
   - each verdict;
   - the biggest lesson;
   - the benchmark scores (tier A and tier B);
   - a merged list of the top 5 gaps, each with its source and tier;
   - suggested library additions.
4. Append one signal line per reviewer to `~/.claude/benchmarks/framework-signals.md` (create the file if needed) in the format given in the framework-improvement skill.

Change no deliverable. Fixes go back through the owner agent, or through /plan-change if the deliverable is approved.
