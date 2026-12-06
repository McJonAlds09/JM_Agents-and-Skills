---
name: software-planning-framework
description: Use when starting a new app, internal tool, feature or redesign before code exists; when changing an already-planned product; when someone says "plan this", "design the UX", "write the PRD", "what should we build", "change the plan"; or when a coding agent is about to start without approved user journeys, navigation, wireframes, acceptance criteria or a system design.
---

# Software Planning Framework (UX-First)

## Overview

Turn an idea into an approved, written plan before any code is written, then build it,
launch it, train users on it and check that it worked. A coding agent fills gaps with
guesses, and every gap becomes a screen, flow or rule that nobody chose.

**Core principles**
1. UX is planned as explicit deliverables, not left to the coder.
2. The coding agent never makes product or UX decisions.
3. Each stage is checked by a reviewer, then approved by a human. No yes, no next stage.
4. Everything is traceable: requirement → journey step → screen → acceptance criterion → task → test.
5. Approved documents change only through a change proposal.

## Where Things Live

- **Plan folder:** `docs/plan/<project-slug>/`, one folder per project.
- **Templates:** `templates/` in this skill's folder
- **Review checklists:** `checklists.md` in this skill's folder
- **Change proposals:** `docs/plan/<project-slug>/changes/CP-<nnn>-<slug>.md`

Copy a template into the plan folder the first time it is needed. (In Claude Code the skill's folder is shown as its base directory when the skill loads.)

## Stages, Deliverables and Gates

| Stage | Owner agent | Deliverables | Gate (user approves) |
|-------|-------------|--------------|----------------------|
| Setup | orchestrator (`/plan`) | 00 principles · 00 status & decisions · 00 traceability | (with G1) |
| A · Discovery & requirements | product-analyst, security-privacy | 01 product brief · 02 users, jobs & research · 03 requirements (PRD) · 09a §1–2 data & privacy | **G1**: right problem, right users, right scope |
| B · UX research & design | ux-researcher, ui-designer | 04 journeys · 05 IA & navigation · 06 wireframes, prototype, microcopy & design system · 07 usability test + results | **G2**: users complete key tasks unaided and within budget |
| C · Acceptance & architecture | product-analyst, solution-architect, security-privacy | 08 acceptance criteria & v1 scope · 09 system design · 09a §3–8 threat model, security requirements, database / GitHub / secrets / public settings | **G3**: testable v1 scope; design serves the journeys; security signed off |
| D · Implementation planning | orchestrator (`/plan`) + solution-architect | 10 roadmap & handoff · complete traceability matrix | **G4**: builder can start without asking anything |
| E · Build & verify | developer → code + security review → qa-engineer | code · 11 QA, readiness & UAT · 09a §9 verification | **G5**: release decision; no open Critical/High security findings |
| F · Launch & learn | product-analyst (+ user as trainer) | 12 launch, training, adoption, review, retrospective | **G6**: keep, improve or retire |

**Before every gate** the `plan-reviewer` agent scores the stage's deliverables
against `checklists.md` and updates `00-traceability.md`. A deliverable rated
broken goes back to its owner before the user sees it.

## Running It in Claude Code

The orchestrator runs in the **main conversation** (the `/plan` command), because
subagents can't start other subagents or wait for your approval. It delegates
each deliverable to a specialist subagent and stops at every gate.

| Command | Does |
|---------|------|
| `/plan <idea or project>` | Start a new plan or resume one |
| `/plan-status [slug]` | Show stage, gates, open questions, next step |
| `/plan-review <slug> [deliverable]` | Run the plan-reviewer |
| `/plan-change <slug> <change>` | Create and process a change proposal |
| `/plan-build <slug> [milestone]` | After G4: developer → code + security review → QA |
| `/plan-security [slug] [plan\|code\|all]` | Security & privacy audit of the plan and/or the live repo and settings |
| `/plan-benchmark <slug> [deliverable]` | Compare with best-in-class work; adds a UX review for 04–07 |
| `/library-add <screenshots\|url\|repo\|doc>` | Turn great work into graded, checkable cards |
| `/framework-eval` · `/framework-improve` | Measure the reviewers; run the improvement cycle |

**No subagents or commands available** (for example in claude.ai chat or Cowork, where only this skill is installed)? Play each role yourself, in the same order and with the same gates. Use the agent descriptions in the plugin README's team table as your role briefs.

**Stack choice (stage C):** if the `web-app-dev-framework` skill is installed, use it to choose the stack. It covers Apps Script, Firebase, Supabase and static hosting, and has a patient-data sensitivity gate. Feed it the risk tier from 09a and record its recommendation in the 09 options table.

## How to Run Any Step

1. **Read first:** `00-principles.md`, `00-status-and-decisions.md`, and the approved earlier deliverables.
2. **Ask before writing.** Ask one round of at most 5 questions, each with suggested answers. Don't ask for anything already given.
3. **Compare options.** For each major decision, show 2–3 options with their trade-offs and a recommendation.
4. **Fill the template.** An unknown goes under Open questions, never in a silent placeholder. Mark guesses `[ASSUMED]`.
5. **Review.** Run the plan-reviewer and fix every broken item.
6. **Gate.** Show the user a summary of 5 lines or fewer, the review score, the open questions and the assumptions. Then wait for an explicit yes.
7. **Record.** Update the status file: gate status, the decisions (marked Locked, Builder's discretion or Deferred) and the next step.

## The UX Deep Dive (Stage B)

| Area | Question | Where answered |
|------|----------|----------------|
| Users | Who are they, where, on what device and connection, how skilled; what do they want and fear? | 02 |
| Evidence | What did real users say or show? What do they use today? | 02 |
| Journeys | What are they trying to get done, step by step? | 04 |
| Effort | How many taps, typed fields and screens does each task allow (its budget)? | 04 |
| Errors | What can go wrong at each step, and how do they recover? Are there any dead ends? | 04, 06 |
| Navigation | How do they move between modules? Is every key task ≤ 3 taps/clicks to start? | 05 |
| Grouping & labels | How is information grouped, in the users' own words? | 05 |
| Data entry | Which fields can be defaulted, picked, scanned or removed? | 06 |
| Feedback & wording | How do they know an action worked? Do errors say what to do next? | 06 microcopy |
| Devices & accessibility | Does it work on every device in 02? Are contrast and target sizes adequate? | 06 |
| Usability | Can real users finish the tasks unaided, within budget? | 07 results |

Work through Stage B in this order:
1. Journeys, with failure paths and budgets.
2. Information architecture.
3. Low-fidelity wireframes.
4. Usability test on the wireframes.
5. Fixes.
6. High-fidelity mockups, a clickable prototype, microcopy and the design system.
7. Gate G2.

A good-looking screen is not evidence of usability; only the results in 07 are.

**Failure types to check at every journey step:** no or slow network, invalid input,
server error, an interruption, a session that expires mid-task, a double submit,
refresh/back/deep link mid-task, permission denied, empty data, and a conflicting edit.
A dead end blocks G2.

## Security & Privacy Through Every Stage

Security is planned like UX: written down early and checked at every gate, not bolted on at the end.

| Stage | Security work (09a) |
|-------|---------------------|
| A | Data inventory and classification → **risk tier** (T1 no personal data · T2 personal · T3 sensitive/health); data minimization; Data Privacy Act checklist with the DPO |
| B | Security UX: sign-in, role-based visibility, session timeout that keeps input, privacy notices, safe error messages |
| C | Threat model per data flow; SEC-* requirements (OWASP ASVS L1 for T2, L2 for T3); **database** (RLS, keys, private buckets, backups), **GitHub** (private, 2FA, secret scanning, Dependabot, branch protection), **secrets & API keys** (where stored, scope, rotation, never in the browser), **public exposure** (preview protection, CORS, headers, sharing links) |
| D | Every SEC-* requirement has a task and a test |
| E | Each milestone: `/security-review` on the changes, dependency and secret scans. Before release: the verification table in 09a §9. A Critical or High finding blocks G5 |
| F | Breach response (DPO; regulator notification deadline), access reviews, patching, key rotation, restore tests |

T1 projects complete only the checklists in 09a §5–8 and the release check in §9.
Run `/plan-security` any time to audit the plan, the code and the live settings.

## Benchmarking & Continuous Improvement

- **Benchmark every major gate.** At G1–G3 the benchmark-reviewer compares the deliverables with best-in-class work in the `benchmark-library` skill: standards, government service manuals, top frameworks, your paid sources (kept locally) and screenshots. At G2 the ux-reviewer adds a heuristic, accessibility and pattern review. Every finding cites its source and tier.
- **Feed the library.** Use `/library-add` with screenshots, URLs, repos, documents, courses or books. Each one becomes graded, checkable cards.
- **Improve the framework with evidence.** Every gate logs a signal. `/framework-eval` measures whether the reviewers catch planted defects. `/framework-improve` turns signals into tested, versioned changes. See the `framework-improvement` skill.

## Changing an Approved Plan

Any change to an approved deliverable, and any version-2 feature, starts with a
`CP-change-proposal.md`. The proposal lists the ADDED, MODIFIED and REMOVED IDs,
its impact on each deliverable, and whether usability needs re-testing.

Once the user approves it:
1. Update the affected deliverables.
2. Re-run the plan-reviewer on them.
3. Log the change in the status file.

Small fixes found during testing still need a proposal, but it can be one paragraph long.

## Scaling the Process

| Size of work | Run |
|--------------|-----|
| New product or internal tool | Setup + all stages A–F |
| New feature in an existing product | Change proposal + 03, 04, 06, 07, 08, 10, 12 (training section) |
| Change to one screen | Change proposal + 04 (that journey), 06 (that screen), 08 |

List skipped deliverables and the reason in 10.

## Example (abridged)

Idea: "Track preventive maintenance (PM) and calibration of newborn screening lab
instruments across partner hospitals."

- **00:** Offline first; Data Privacy Act; plain English with Filipino labels where asked.
- **01:** Engineers miss PM due dates and schedules live in spreadsheets. Success = 95% of PMs on time within 6 months (baseline 70%).
- **02:** U1 field service engineer (phone, weak hospital signal; fears blame for a missed PM); U2 service manager; U3 lab head. Evidence: 3 engineer interviews; the current PM spreadsheet reviewed.
- **04 J1 – Do a scheduled PM:** today's list → instrument → checklist → calibration values → lab head sign-off → sync. Budget: ≤ 25 taps, ≤ 6 typed fields, ≤ 6 screens. J1-F1: no signal → saved offline, shown as "Pending sync". J1-F2: app closed mid-checklist → resumes where the engineer left off.
- **06 S03 PM checklist:** includes a state for a value out of tolerance (a remark is required). The serial number is scanned, not typed. Error text: "No signal. Your PM is saved and will send when you're back online."
- **08 AC-07:** Given a value outside tolerance, when the engineer taps Save, then the item is flagged and a remark is required before submit.
- **12:** Pilot at 1 hospital with 2 engineers; import last year's PM spreadsheet; a 1-page quick card and 45-minute hands-on training per engineer; review at 3 months. Kill or rework if on-time PM < 80%.

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| The coding agent decides layout, flows or labels | Send it back; those come only from 04–06. |
| Discovery comes only from the requester's memory | Interview real users and review the tools in use today (02). |
| Screens drawn before journeys | No journey step, no screen. |
| Only the happy path | Apply the failure-type list to every step. |
| High-fidelity mockups before testing low-fidelity ones | Test the wireframes first; fixing them is cheaper. |
| An approved document edited directly | Write a change proposal first. |
| Gate assumed to be passed | A gate passes only after the review score and an explicit yes. |
| Release treated as the finish line | Stage F: training, adoption, measurement, review. |
| Security left to the end | Classify data in A, threat-model in C, scan every milestone in E. |
| API key pasted in code or chat "just to test" | Use environment variables from day one; treat a leaked key as compromised and rotate it. |
