---
name: benchmark-library
description: Use when reviewing or improving a planning deliverable (PRD, user journeys, wireframes, usability test, security plan, QA plan) against best-in-class professional work; when the user shares screenshots, a repo, a template, a course, a book or a URL of high-quality work to learn from; or when asked "how would a professional do this", "benchmark this", "compare with the best", "add this to the library".
---

# Benchmark Library

## Overview

A curated, graded library of the best available work, turned into reusable,
checkable cards. Reviewers compare our deliverables with these cards instead of
with the model's general memory, and every finding cites a source.

**Core principles**
1. **Benchmark against the best evidence, not the most popular.** Grade every source (tiers below) and prefer tier A.
2. **Distill, don't copy.** Cards state rules in our own words, with attribution and a link. Verbatim copying is allowed only where the licence allows it (MIT, OGL, public domain), and only for short passages.
3. **Every rule in a card must be checkable.** A reviewer can say "met / not met / not applicable" and point to where.
4. **Screenshots are evidence of what was built, not of why.** Record only what is visible; mark everything else `[INFERRED]`.
5. **Paid and private material never enters the repo.** It stays in the local library on your computer.

## Where Things Live

| What | Where | Committed? |
|------|-------|-----------|
| Source registry | `sources.md` (this folder) | Yes |
| Exemplar cards: what a best-in-class deliverable contains | `exemplars/<deliverable>.md` | Yes |
| Pattern cards: reusable UI/UX patterns, with checkable rules | `patterns/<pattern>.md` | Yes |
| Card templates | `templates/` | Yes |
| Screenshot capture script | `scripts/capture.cjs` | Yes |
| **Local library**: paid courses, books, purchased templates, private screenshots, and cards made from them | `~/.claude/benchmarks/` on your computer | **Never** |
| Project-specific references (screenshots of the current tool, competitor screens) | `docs/plan/<slug>/benchmarks/` | Cards yes; raw screenshots only if they contain no personal data |

Reviewers search all three locations: this folder, `~/.claude/benchmarks/`, and the project's `benchmarks/` folder.

## Source Quality Tiers

| Tier | What qualifies | Examples | Weight |
|------|----------------|----------|--------|
| **A: standards & research-backed** | Official standards; government service manuals built on published user research; peer-reviewed or large-sample research | WCAG 2.2, OWASP ASVS, ISO 9241-210, GOV.UK Design System, NHS digital service manual, USWDS, Nielsen Norman Group research | A rule from tier A wins any conflict |
| **B: proven practice** | Widely adopted, permissively licensed frameworks and design systems from serious teams, with visible usage | github/spec-kit, BMAD-METHOD, OpenSpec, Material Design, Apple HIG, IBM Carbon, Shopify Polaris, Atlassian Design | Use where tier A is silent |
| **C: expert, paid or proprietary** | Courses, books, paid templates, and conference talks by recognised practitioners | Your purchased courses, books and templates | Local library only; cite as "local: <title>" |
| **D: observed examples** | Screenshots or teardowns of excellent live products, award winners and competitor tools | Screens of well-rated apps; Mobbin-style references you have access to | Patterns only; confirm each rule against tier A/B before relying on it |

**Admission test for any source:** an identifiable author or organisation; evidence or wide adoption; relevance to our users (internal tools, mobile, low connectivity, health data); a known licence; and recency (or a timeless principle).

## How to Benchmark a Deliverable

1. Find the exemplar card for the deliverable type (`exemplars/`) and the pattern cards for the screens and flows it contains (`patterns/`).
2. For each rule in those cards, mark it **met / partly / missing / not applicable**, and cite the location in our deliverable.
3. Write a **gap table** with columns: rule, source (with tier), our status, the fix, and the impact (high/med/low).
4. Give a **benchmark score**: the percentage of applicable rules met, reported separately for tier A and tier B.
5. Name the **one thing the best example does that ours doesn't** (the biggest lesson).

The result is advice for the owner agent; it never overrides an approved decision without a change proposal.

## How to Add to the Library

Use the `library-curator` agent, or follow these steps yourself:

| Input | Steps |
|-------|-------|
| **Screenshot(s)** | 1. Read each image.<br>2. Fill `templates/pattern-card.md` in "observed" mode: layout, hierarchy, number of fields, primary action, the states visible, the microcopy word for word, and estimated taps.<br>3. Mark everything that isn't visible as `[INFERRED]`.<br>4. Convert the observations into checkable rules.<br>5. Cross-check each rule against tier A/B and note agreement or conflict. |
| **Live URL** | Capture desktop and mobile screenshots with `node scripts/capture.cjs <url> <outdir>` (needs network access), then follow the screenshot steps. |
| **GitHub repo** | 1. Check the licence.<br>2. Read its templates, checklists and agent prompts.<br>3. Write exemplar cards for what it does best. Credit the repo and record the commit or date. |
| **Document, course or book** | Distill the rules into exemplar or pattern cards. Paid material goes to `~/.claude/benchmarks/` only. |

After every addition:
1. Add or update the row in `sources.md` (tier, licence, status, date checked).
2. If a new rule should become a standard check, propose it to the framework through `framework-improvement` (the framework's own change process). Never edit the checklists directly.

## Quick Reference: Current Exemplar and Pattern Cards

See `sources.md` for the full registry. These cards are written:
- `exemplars/requirements-prd.md`
- `exemplars/journeys-and-flows.md`
- `exemplars/usability-testing.md`
- `exemplars/qa-and-uat.md`
- `exemplars/plan-quality-process.md`
- `patterns/forms-and-questions.md`
- `patterns/errors-and-validation.md`
- `patterns/check-answers-and-confirmation.md`
- `patterns/multi-step-tasks.md`
- `patterns/service-failure-pages.md`

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| "Best practice says…" with no source | Every rule needs a source and a tier. |
| Copying a paid template into the repo | Distill it into a card in the local library. |
| Treating a beautiful screenshot as proof the design works | Tier D only: confirm against research-backed guidance, then test with your users (07). |
| A benchmark score treated as a pass | Usability results and outcome metrics decide; benchmarks only find gaps. |
| Adding a rule straight into the checklists | Propose it through framework-improvement, with eval evidence. |
