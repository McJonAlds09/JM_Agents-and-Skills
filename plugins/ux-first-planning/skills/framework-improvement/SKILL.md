---
name: framework-improvement
description: Use when improving the software planning framework itself - after a project gate, retrospective or release; when reviewers miss problems or flag noise; when a template feels too heavy or a section keeps coming back empty; when a new benchmark source is added; on a monthly or quarterly framework review; or when asked to "improve the framework", "run the evals", "what should we change in the process".
---

# Framework Improvement

## Overview

The framework is a product too. It improves through a **measured loop**, not through
ideas alone: every change needs evidence, is tested on the eval fixtures, and is
recorded with a version.

**The loop: Capture → Measure → Benchmark → Propose → Test → Release → Learn**

| Step | What happens | Output |
|------|--------------|--------|
| **1 Capture** | Every gate, retrospective, defect and piece of friction becomes a **signal**, one line each | `~/.claude/benchmarks/framework-signals.md` (local, across projects) |
| **2 Measure** | Signals and eval runs update the **scorecard** | `improvement/scorecard.md` (framework repo) |
| **3 Benchmark** | Compare the templates and reviewers with the library's exemplar and pattern cards; scan for new tier A/B sources | Gap maps in `benchmark-library/exemplars/*` |
| **4 Propose** | The top problems become **framework change proposals** (FW-CP), each with evidence and an expected effect on a metric | `improvement/proposals/FW-CP-<nnn>.md` |
| **5 Test** | Run `/framework-eval` before and after the change: reviewers must catch the same or more planted defects, with no more noise | Eval results in the FW-CP |
| **6 Release** | Version bump, CHANGELOG entry, push, and `/plugin marketplace update` on each computer | `CHANGELOG.md`, `plugin.json` version |
| **7 Learn** | Next cycle: did the metric move? If not, revert or rethink | Scorecard trend |

## Signals to Capture (one line each)

Format: `yyyy-mm-dd | project | type | deliverable | what happened | evidence`

| Type | Example |
|------|---------|
| `send-back` | The plan-reviewer sent 04 back: no failure path on J2 |
| `escaped-defect` | QA or a user found a problem the plan should have caught (most important) |
| `usability-fail` | A test task failed for a reason a template should have prompted |
| `reviewer-miss` | You found something the reviewers didn't |
| `reviewer-noise` | A finding was wrong or not useful |
| `friction` | A section was too heavy, unclear or always "N/A" |
| `outcome` | A launch metric was hit or missed (from 12) |
| `new-source` | A high-quality source was found and added to the library |

The `/plan` command appends a signal at every gate. Add your own anytime: "log a framework signal: …".

## Scorecard Metrics

| Metric | How measured | Target |
|--------|--------------|--------|
| **Reviewer recall** | Planted defects caught ÷ planted defects, on the eval fixtures | ≥ 90% |
| **Reviewer precision** | Valid findings ÷ all findings on the fixtures, manually checked | ≥ 80% |
| **Escaped defects** | Problems found in QA, UAT or production that trace to a planning gap, per project | Falling |
| **First-pass gate rate** | Deliverables ready for the gate without a send-back | Rising, ≥ 70% |
| **Usability first-test pass rate** | Tasks passed in the first 07 round | Rising |
| **Benchmark coverage** | Tier A/B exemplar rules covered by our templates (from the gap maps) | Rising |
| **Weight** | Template sections left empty or "N/A" in ≥ 2 projects; SKILL.md line count | Falling or stable |
| **Outcome** | Projects meeting their 01 success metric at the 12 review | Rising |

## Rules for Changing the Framework

1. **Evidence first.** Every proposal cites signals, eval results or a benchmark gap (tier A/B).
2. **Test before release.** Run `/framework-eval` before and after. If recall or precision drops, the change doesn't ship.
3. **Subtract as well as add.** For every section added, look for one to merge or remove. Sections marked "N/A" in 2 or more projects are candidates for removal, or for becoming conditional.
4. **One change per proposal** when a metric needs to show its effect; bundle only cosmetic fixes.
5. **Version every release (semver).**
   - **Patch:** wording fixes.
   - **Minor:** a new section, check, card, agent or command.
   - **Major:** stages, gates or deliverable numbers change. Include a migration note for plans in progress.
6. **Plans in progress keep their version.** A new version applies from the next gate, and only if you agree.
7. **Library rules enter checklists only via an FW-CP.** A rule must come from tier A/B, or have caught real defects (status "verified-in-eval").

## Cadence

| When | Do |
|------|----|
| Every gate | Automatic: append a signal (send-backs, review score) |
| End of every project (12 retrospective) | `/framework-improve`: harvest signals, scorecard, top 3 proposals |
| Monthly | Benchmark scan: new tier A/B sources, re-check "registered" sources, distill the next one in `sources.md` |
| Quarterly | Full review: metric trends, prune heavy sections, refresh eval fixtures with recently escaped defects |

## Evals

Fixtures live in the plugin's `evals/`. Each fixture is a small plan with
**planted defects** listed in `expected-findings.md`, which the reviewers must not see.
`/framework-eval` runs the reviewers on each fixture and scores recall and precision.

- **Add a fixture** whenever a defect escapes to QA or production: plant that defect and check that the reviewers now catch it.
- **Rotate fixtures** so the framework doesn't overfit to one example.

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Changing templates because an idea "sounds good" | Write an FW-CP with evidence and an eval run. |
| Only adding, never removing | Apply the weight metric; prune each quarter. |
| Trusting reviewer scores without checking findings by hand | Precision needs a human check of every flagged item in the eval. |
| Fixtures the reviewers have "seen" | Keep `expected-findings.md` out of the reviewer's inputs; rotate fixtures. |
| Updating the plugin cache directly | Change the framework repo, push, then `/plugin marketplace update`. |
