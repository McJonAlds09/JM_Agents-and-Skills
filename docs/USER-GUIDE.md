# UX-First Planning: User Guide

*Plugin version 1.1 · For planning and building internal tools with Claude Code*

---

## 1. What it is, in one minute

You describe a tool idea. Claude walks it through six stages, each finished by a short
review and **your approval** before the next stage starts:

| Stage | You end up with | You approve at |
|-------|-----------------|----------------|
| A. Discovery | The problem, users, research with real users, requirements | **G1** |
| B. UX design | Journeys, navigation, wireframes, usability test with real users | **G2** |
| C. Acceptance & architecture | Testable acceptance criteria, system design, security & privacy plan | **G3** |
| D. Build plan | Milestones and tasks | **G4** |
| E. Build & verify | Working code, QA, user acceptance test | **G5** |
| F. Launch & learn | Rollout, data migration, training, measuring results | **G6** |

The coding agent only builds what you approved. It never decides layouts, flows or labels.

**What's included**

| Kind | Name | Purpose |
|------|------|---------|
| Plugin | `ux-first-planning` | Contains everything below |
| Skills | `software-planning-framework` | The process, templates and checklists |
| | `benchmark-library` | Best-quality reference work (GOV.UK, spec-kit, BMAD…), turned into checkable rules |
| | `framework-improvement` | How the framework improves itself with evidence |
| Agents (12) | product-analyst, ux-researcher, ui-designer, solution-architect, security-privacy, developer, qa-engineer | Do the work |
| | plan-reviewer, ux-reviewer, benchmark-reviewer | Check the work before you see it |
| | library-curator | Adds new reference material |
| Your own skill | `web-app-dev-framework` | Chooses the tech stack in stage C (used automatically) |

---

## 2. Where to use it

| Where | Works? | Use it for |
|-------|--------|------------|
| **Claude Code desktop app (Code tab)**, Mac or Windows | ✅ **Full**: agents, commands, gates | **Recommended for real projects** |
| Claude Code in a terminal or VS Code | ✅ Full | Same as above, if you prefer them |
| claude.ai/code (cloud sessions) | ⚠️ Works, but you must install the plugin in each new session, and you need a GitHub repo per tool | Working away from your computer |
| claude.ai chat, desktop chat, Cowork | ⚠️ Skills only (upload the zips): no agents or slash commands; Claude plays each role itself | Quick planning conversations |
| Claude mobile app | ❌ Not for running it | Read your plans, approve gates in cloud sessions |

---

## 3. Install it once on your computer

The plugin lives on the `main` branch of `McJonAlds09/JM_Agents-and-Skills`.
If you make that repo private, sign in to GitHub on your computer first (`gh auth login` in a terminal).

**Option A: inside the Claude Code desktop app** (Code tab, any folder, on your **local** computer, not a cloud session):
1. Type these two commands, one at a time:
   ```
   /plugin marketplace add McJonAlds09/JM_Agents-and-Skills
   /plugin install ux-first-planning@jm-tools
   ```
2. If asked for a scope, choose **User**. That's the global option.
3. Restart the session. Type `/` and you should see `/plan`.

**Option B: from a terminal** (PowerShell on Windows), if the `/plugin` command isn't offered in the app:
```
claude plugin marketplace add McJonAlds09/JM_Agents-and-Skills
claude plugin install ux-first-planning@jm-tools --scope user
claude plugin list
```
This needs the Claude Code CLI (`npm install -g @anthropic-ai/claude-code`, or the installer from the Claude Code docs).

The plugin now works in **every folder** on that computer.

**Updating later.** When improvements are pushed, run:
```
/plugin marketplace update jm-tools
```

**For claude.ai chat or Cowork:** upload the three zips in `dist/` in
**claude.ai → Settings → Capabilities → Skills**.

---

## 4. Start a new tool idea

1. **Make a new, empty folder for the tool**, for example `Documents/Claude-Projects/parts-request-tool`.
   Your `new-project-scaffold` skill can create it in your standard structure. Say "scaffold a new project called …".
   - Use one folder per tool.
   - **Don't** plan inside the plugin's repo (`JM_Agents-and-Skills`); that's the framework's own source.
2. Open that folder in the Claude Code desktop app.
3. Type:
   ```
   /plan <your idea in one or two sentences>
   ```
   For example: `/plan A tool for hospital labs to request spare parts and consumables from us, and track the status`
4. Claude creates `docs/plan/<tool-name>/` and asks about **project principles**: offline use, privacy, language, devices.
5. Then **Stage A** starts. Claude asks up to 5 questions at a time, each with suggested answers. Pick an answer or type your own.

**Good things to bring**
- Notes from talking to real users (engineers, lab staff, coordinators). Claude gives you an interview guide.
- The spreadsheet, form or logbook you use today. Photos are fine.
- Screenshots of tools you like. Add them with `/library-add`.

---

## 5. What happens at each gate

Before you see anything, the reviewers check the work:
- **plan-reviewer:** completeness and consistency;
- **benchmark-reviewer:** comparison with best-quality examples;
- **ux-reviewer:** usability and accessibility (at G2);
- **security-privacy:** data and security (at G1 and G3).

Weak work goes back to its owner automatically. Then Claude shows you:
1. a summary of 5 lines or fewer;
2. the review verdict, the **benchmark score** and the **biggest lesson**;
3. open questions, assumptions, and decisions to lock in.

**You reply** with:
- **"approve"**, to continue to the next stage;
- corrections in plain words ("users are field engineers, not lab staff", "drop the reports for v1");
- "explain X", if something is unclear.

**Stopping and resuming.** Close anytime. Next time, open the same folder and type `/plan <tool-name>`.
It continues from `00-status-and-decisions.md`.

---

## 6. Command cheat sheet

| Command | When |
|---------|------|
| `/plan <idea or tool-name>` | Start or continue |
| `/plan-status` | "Where are we?" Stage, gates, open questions, next step |
| `/plan-review <tool-name> [04]` | An independent check of the whole plan, or one document |
| `/plan-benchmark <tool-name> [06]` | Compare with best-in-class work (UX review included for 04–07) |
| `/plan-security <tool-name> [plan\|code\|all]` | Security & privacy audit, including the database, GitHub settings, API keys and public links |
| `/plan-change <tool-name> <change>` | Change something already approved, or add a v2 feature |
| `/plan-build <tool-name> [M1]` | After G4: build a milestone → code + security review → QA |
| `/library-add <screenshots \| link \| repo \| notes>` | Add great work to the reference library |
| `/framework-eval` | Test how well the reviewers catch planted mistakes |
| `/framework-improve` | Improve the framework from what was learned (run in the framework repo) |
| `/skill-improve web-app-dev-framework` | Auto-improve your stack-choice skill (section 9) |

---

## 7. The documents it creates (`docs/plan/<tool-name>/`)

| File | What it is | Main question it answers |
|------|-----------|--------------------------|
| 00-principles | Rules for this project | What must always be true (offline, privacy, language)? |
| 00-status-and-decisions | Progress and decision log | Where are we, and what did we decide? |
| 00-traceability | Links between everything | Does every requirement have a screen, a test and a task? |
| 01 Product brief | Problem and goals | What problem, for whom, and how will we know it worked? |
| 02 Users & research | Users, interviews, evidence | Who are the users, and what do they really do today? |
| 03 Requirements | What the tool must do | What exactly, and what data, and why? |
| 04 Journeys | Step-by-step tasks, failure paths, effort budgets | How does each task flow, and what can go wrong? |
| 05 Navigation | Menus and labels | Can users find each task in ≤ 3 taps? |
| 06 Wireframes | Screens, states, wording, design system | What does each screen show, in every state? |
| 07 Usability test | Testing with 5 real users | Can people finish tasks without help? |
| 08 Acceptance criteria | Given / When / Then | How do we prove it works? |
| 09 System design | Stack, data, APIs | How is it built (chosen with web-app-dev-framework)? |
| 09a Security & privacy | Data rating, Data Privacy Act, database, GitHub, keys, public settings | Is the data safe? |
| 10 Roadmap | Milestones and tasks | In what order do we build? |
| 11 QA & UAT | Test results, release decision | Is it ready? |
| 12 Launch | Rollout, training, measurement | Did it work for the users? |

**Smaller jobs need fewer documents.** A single new feature uses about 7 of them; a change to one screen uses 3.
Claude tells you which ones it skips.

---

## 8. The reference library: benchmarking against the best

Reviewers compare your plan with **graded** sources. The higher tier wins when sources disagree.

| Tier | What | Examples |
|------|------|----------|
| A | Standards and research-backed guidance | GOV.UK Design System, NHS service manual, WCAG, OWASP, Data Privacy Act |
| B | Proven frameworks and design systems | spec-kit, BMAD, Material Design, IBM Carbon |
| C | Your paid courses, books and templates | Kept **only on your computer** in `~/.claude/benchmarks/` |
| D | Screenshots of excellent apps | Used only after tier A/B guidance confirms them |

**Adding material**
```
/library-add ~/Pictures/great-app-screens/*.png
/library-add https://example.com/a-great-form
/library-add owner/some-great-repo
/library-add "My notes from <course name>, chapter 3"
```
Each source becomes **checkable rules** with credit to the source. Paid content never goes into a repo.

---

## 9. Auto-improving your web-app-dev-framework skill

Run this in **any folder** in Claude Code, for example a folder called `skill-work`:
```
/skill-improve web-app-dev-framework
```
This command:
1. copies your skill, so the original isn't touched;
2. **tests it on 10 scenarios**, including the patient-data gate, offline use in hospitals, external users, daily alerts and pricing questions;
3. **checks every price, limit and quota** against official vendor pages, with dates and links;
4. compares it with official best-practice docs for security per stack, offline use, backups and moving from Sheets to a database;
5. proposes up to 5 improvements with evidence, then **waits for your OK**;
6. re-tests, and keeps a change only if the score holds or improves **and the patient-data gate never fails**;
7. gives you a **new zip** to upload in **claude.ai → Settings → Capabilities → Skills** (replace the old one).

Add a focus if you like: `/skill-improve web-app-dev-framework offline field use`.

**In claude.ai chat**, where there are no commands, paste this prompt:

> Improve my `web-app-dev-framework` skill using a measured loop.
> 1. Write 10 test scenarios: the default Sheets path, a patient-data request (it must stop at the sensitivity gate), external users without Google accounts, a daily alert, offline phone use in hospitals, 200k rows with joins, a public stats page, a Firebase vs Supabase pricing question, stage C with risk tier T3, and "just give me the code".
> 2. Grade how the current skill handles each one (pass / partial / fail).
> 3. Check every price, limit and quota against official vendor pages; list the old value, new value, link and date.
> 4. Compare with official best practices: security for each stack, Data Privacy Act data minimization, offline, backups, version control, migrating Sheets to a database, and fit with my ux-first-planning framework.
> 5. Propose up to 5 changes with evidence. Keep my personal context sections. Keep SKILL.md under 200 lines. Wait for my approval.
> 6. Apply, re-grade, keep only changes that don't lower the score and never fail the patient-data scenario. Add a CHANGELOG entry and give me the updated files as a zip.

**How often:** monthly, or whenever pricing changes or a build hits a problem the skill should have warned about.

---

## 10. Keeping the whole framework improving

- **Automatic:** every gate logs a "signal" to `~/.claude/benchmarks/framework-signals.md`: send-backs, problems the reviewers missed, sections that felt heavy.
- **After each project:** open the framework repo (`JM_Agents-and-Skills`) and run `/framework-improve`. It proposes tested, versioned changes.
- **Monthly:** `/library-add` a few new high-quality sources.
- **Quarterly:** `/framework-eval`, then prune sections you always mark "N/A".

Tell Claude anytime: *"Log a framework signal: the 07 template was too long for a small tool."*

---

## 11. Troubleshooting

| Problem | Fix |
|---------|-----|
| `/plan` doesn't appear | Restart the session. Check `/plugin`, where the plugin should be enabled. Try `/ux-first-planning:plan` |
| "Marketplace not found" or a clone error | Use the new name `McJonAlds09/JM_Agents-and-Skills`. If the repo is private, sign in to GitHub on that computer (`gh auth login`) |
| "source doesn't match its extraKnownMarketplaces entry" | An older `jm-tools` entry exists. Run `claude plugin marketplace remove jm-tools`, then add it again. Or run `scripts/install-windows.ps1` |
| `/plugin` isn't recognised | You're in a cloud session or claude.ai chat. Start a **local** session in the desktop app, or use Option B (terminal) |
| Claude starts coding too early | Say "stop: we're at stage X, no code before G4" |
| Too many documents for a small idea | Say "this is a small tool; use the scaled-down set" |
| Wrong agent name error | Plugin agents may carry a prefix, e.g. `ux-first-planning:ux-researcher` |
| You changed your mind after approving | `/plan-change <tool-name> <what changed>` |

---

## 12. Rules worth remembering

1. **Approve explicitly.** Nothing moves without your "yes".
2. **Real users beat good guesses.** Interview 3–5 people and test the wireframes with 5.
3. **No patient data unless it's truly needed.** The security stage will challenge it.
4. **Keys and passwords never go in chat, code or documents.**
5. **A benchmark score finds gaps; only real users finishing tasks proves the design works.**
