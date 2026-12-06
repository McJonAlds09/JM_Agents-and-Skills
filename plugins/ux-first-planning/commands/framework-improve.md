---
description: Run the framework improvement cycle - harvest signals, update the scorecard, benchmark the framework, propose and (after approval) apply the top changes with evals before and after. Usage - /framework-improve [focus]
argument-hint: [optional focus, e.g. "usability templates"]
---

Input: $ARGUMENTS

Follow the `framework-improvement` skill. Run this in the **framework source repo** (the one that contains `plugins/ux-first-planning/`). If this isn't that repo, stop and say so.

1. **Capture.** Read:
   - `~/.claude/benchmarks/framework-signals.md`;
   - any `docs/plan/*/reviews/` and 12 retrospectives in this repo;
   - the latest eval results.
2. **Measure.** Update `improvement/scorecard.md`. If there is no eval result for the current version, run /framework-eval first.
3. **Benchmark.** Read the gap maps in `benchmark-library/exemplars/*`, and check `sources.md` for the next source to distill.
4. **Propose.** Rank problems by impact × frequency, as follows:
   - escaped defects first;
   - then reviewer misses;
   - then friction;
   - then benchmark gaps.

   Write the top 3 as `improvement/proposals/FW-CP-<nnn>.md` using the skill's template. Each must include what it removes or merges, not only what it adds.
5. **Stop for approval.** Show the 3 proposals in 5 lines each.
6. **For each approved proposal:**
   - apply it;
   - run /framework-eval;
   - keep the change only if recall and precision did not fall;
   - bump the version in `plugins/ux-first-planning/.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`;
   - add a CHANGELOG entry;
   - mark the FW-CP Released.
7. Ask before committing and pushing. After pushing, remind the user to run `/plugin marketplace update jm-tools` on each computer.
