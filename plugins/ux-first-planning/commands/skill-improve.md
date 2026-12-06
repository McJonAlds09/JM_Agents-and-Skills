---
description: Auto-improve a skill (default web-app-dev-framework) with the framework-improvement loop - baseline evals, freshness check of facts and prices, benchmark against official sources, proposals, approval, re-test, versioned zip ready for claude.ai. Usage - /skill-improve [skill-name] [focus]
argument-hint: [skill-name] [optional focus]
---

Input: $ARGUMENTS. The default skill is `web-app-dev-framework`.

Follow the `framework-improvement` skill's loop, applied to one skill. Work in a **copy**; never edit the synced original.

## 1. Set up
1. Find the skill with Glob: `~/.claude/skills/**/<skill-name>/SKILL.md`, then `.claude/skills/<skill-name>/`. If it isn't found, ask the user to download it from claude.ai (Settings → Capabilities → Skills) and give the path or zip.
2. Copy it to `skills-dev/<skill-name>/` in the current folder. Read every file in full.
3. Find the eval scenarios: `<plugin>/evals/skills/<skill-name>.md` (Glob `~/.claude/**/evals/skills/<skill-name>.md`). If there are none, draft 8–10 scenarios covering:
   - the default path;
   - each safety gate (at least one scenario must hit it);
   - each branch of its decision logic;
   - one known weakness;
   - one scope-creep request.

   Show them to the user before using them.

## 2. Baseline
Run every scenario as a **separate fresh subagent** that is given only the copied skill's files and the scenario prompt. Grade each one pass / partial / fail against "Expected". Record the score.

## 3. Freshness check (facts go stale)
For every number, limit, price, quota or product claim in the skill and its references:
- check it against the vendor's **official** docs or pricing page (tier A) via web search;
- record the old value, the new value, the source URL and today's date.

For web-app-dev-framework that means:
- Apps Script quotas and limits;
- the Firebase Spark and Blaze plans and Functions requirements;
- Supabase free-tier limits and pausing;
- GitHub Pages, Netlify, Vercel and Cloudflare Pages free tiers;
- any AppSheet or Looker Studio options.

## 4. Benchmark (best-quality sources only)
Compare the skill with official best-practice docs (tier A/B in the `benchmark-library` skill). Look for missing guidance on:
- **security per stack:** Apps Script "Execute as" and "Who has access" deployment settings and scopes; Supabase RLS and the anon vs service-role key; Firebase security rules; secrets handling;
- **privacy:** Data Privacy Act data minimization;
- offline and mobile field use;
- backups and restore;
- testing and version control (clasp);
- the migration path from Sheets to a database;
- cost alerts;
- **integration with ux-first-planning:** accept the risk tier T1–T3 from 09a and produce input for the 09 options table and 09a §5–8.

Check the user's signals in `~/.claude/benchmarks/framework-signals.md` for entries about stacks.

## 5. Propose
Write up to 5 proposals, ranked by impact. Each one gives:
- the evidence: a scenario failure, a stale fact or a benchmark gap with its source;
- the exact change;
- what it removes or merges;
- the expected effect on the scenario score.

**Rules:**
- Keep the author's personal context and constraints sections; they are intentional.
- Keep SKILL.md under ~200 lines; detail goes into the references.
- Keep the description trigger-focused.

**Stop and ask for approval.**

## 6. Apply and re-test
1. Apply the approved proposals to the copy.
2. Re-run all scenarios with fresh subagents.
3. Keep a change only if the score is the same or higher **and no safety-gate scenario fails**.
4. Add a `CHANGELOG.md` entry in the skill folder: version, date, changes, scores before and after, and the sources checked.

## 7. Deliver
1. Zip it: `cd skills-dev && zip -r ../<skill-name>-v<version>.zip <skill-name>`.
2. Tell the user:
   - upload the zip in **claude.ai → Settings → Capabilities → Skills**, replacing the old version, so it syncs to every surface;
   - the score before and after, and the facts that changed.
3. Offer to also add the skill to the ux-first-planning plugin repo, so it versions and installs with the framework.
