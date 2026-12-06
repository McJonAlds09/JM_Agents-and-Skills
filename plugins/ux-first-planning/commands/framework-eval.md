---
description: Test the framework's reviewers on eval fixtures with planted defects and score recall and precision. Usage - /framework-eval [fixture-name|all]
argument-hint: [fixture|all]
---

Input: $ARGUMENTS (default: all)

Find the plugin's `evals/` folder with Glob: `plugins/ux-first-planning/evals/` in this repo first, then `~/.claude/**/ux-first-planning/**/evals/README.md`.

For each fixture:
1. Copy `<fixture>/plan/` to a scratch folder. Reviewers must never see `_answers/`.
2. Run the plan-reviewer, ux-reviewer, benchmark-reviewer and security-privacy (audit-the-plan mode) subagents on the copy, in parallel. Tell them only: "Review this plan", and give its path.
3. Read `<fixture>/_answers/expected-findings.md`. For each planted defect, mark it **caught** (any reviewer found the same problem) or **missed**, and record which reviewer caught it.
4. Judge **every** reviewer finding by hand:
   - **valid:** a planted defect, or listed under the precision notes;
   - **valid-new:** a genuine issue the answer key lacks;
   - **noise:** wrong or not useful.
5. Compute:
   - recall = caught ÷ planted;
   - precision = (valid + valid-new) ÷ all findings;
   - per-reviewer recall.

Report a table per fixture, the list of misses (the most important output), and any noise. Append a row to `improvement/scorecard.md` if this is the framework repo; otherwise show the row for the user to add.

If a valid-new finding is real, suggest adding it to the answer key.
