---
name: software-planning-framework
description: Use when starting a new app, internal tool, feature or redesign before code exists; when someone says "plan this", "design the UX", "write the PRD", "what should we build"; or when a coding agent is about to start without approved user journeys, navigation, wireframes, acceptance criteria or a system design.
---

# Software Planning Framework (UX-First)

## Overview

Turn an idea into an approved, written plan **before** any code: product
brief, requirements, a deep UX phase, system design, roadmap, and QA/UAT
plan. A coding agent fills gaps with guesses; every gap left here becomes a
screen, flow or rule nobody chose.

**Core principles**
1. UX is planned as explicit deliverables, not left to the coder.
2. The coding agent never makes product or UX decisions. It builds what was approved.
3. Each stage ends in a **human approval gate**. No yes, no next stage.
4. Everything is traceable: journey step `J1.3` → screen `S04` → criterion `AC-12` → test.

## Stages, Deliverables and Gates

All deliverables go in `docs/plan/`, copied from `templates/`:
`cp .claude/skills/software-planning-framework/templates/<file> docs/plan/`

| Stage | Owner agent | Deliverables | Gate (user approves) |
|-------|-------------|--------------|----------------------|
| A · Discovery & requirements | product-analyst | 01 product brief · 02 users & jobs · 03 requirements (PRD) | G1: right problem, right users, right scope |
| B · UX research & design (the deep part) | ux-researcher, ui-designer | 04 user journeys · 05 information architecture · 06 wireframes, prototype & design system · 07 usability test plan + results | G2: users can complete the key tasks without help |
| C · Acceptance & architecture | product-analyst, solution-architect | 08 acceptance criteria & v1 scope · 09 system design | G3: testable v1 scope and a design that serves the journeys |
| D · Implementation planning | project-orchestrator | 10 roadmap & handoff | G4: builder can start without asking anything |
| E · Build & verify | developer, qa-engineer | code · 11 QA & UAT | G5: release decision |

The orchestrator agent (`.claude/agents/project-orchestrator.md`) runs this
sequence and calls the specialists. Without it, run the stages yourself.

## How to Run Any Step

1. **Ask before writing.** One round of at most 5 questions, each with
   suggested answers. Never ask for what the user already gave.
2. **Fill the template.** Replace every `<...>`. An unknown becomes an entry
   under **Open questions**, never a silent placeholder.
3. **Mark guesses** as `[ASSUMED]` in **Assumptions**.
4. **Gate.** Summarize in 5 lines or fewer, list open questions, ask for
   approval. Record it at the top of the file: `Status: Approved by <name>, <date>`.
5. **Trace forward.** Use the IDs so later stages can be checked against earlier ones.

## The UX Deep Dive (Stage B)

Answer every question below in writing before G2:

| Area | Question | Where answered |
|------|----------|----------------|
| User roles | Who uses it, where, on what device, how skilled? | 02 |
| Journeys | What are users trying to get done, step by step, including bad days? | 04 |
| Navigation | How do users move between modules; is every key task ≤ 3 taps/clicks? | 05 |
| Grouping | How is information grouped and labelled, in the users' own words? | 05 |
| Data entry | Which inputs can be defaulted, picked, scanned or removed? | 06 |
| Feedback | How does the user know an action worked? | 06 |
| Errors | What happens when something fails, and how do they recover? | 04, 06 |
| Responsiveness | Does it work on each device in 02? | 06 |
| Accessibility | Contrast, tap size, keyboard, readable language? | 03 NFR, 06 |
| Usability | Can real users finish the tasks unaided? | 07 results |

Order inside Stage B: journeys → IA → **low-fi** wireframes → usability test on
wireframes → fix → high-fi mockups + clickable prototype → design system → G2.
A good-looking screen is not evidence of usability; only the 07 results are.

**Quality bar**
- Each journey has a happy path **and** at least one failure path
  (no network, wrong input, interrupted task, missing permission).
- Each screen lists its states: empty, loading, error, success, too much data (+ offline if relevant).
- Every journey step maps to a screen; no orphan screens.
- Usability tests use 3–5 real users of the named type, with a pass threshold per task.
- Acceptance criteria are Given / When / Then and observable by someone who didn't write the code.

## Scaling the Process

| Size of work | Run |
|--------------|-----|
| New product or internal tool | All stages A–E |
| New feature in existing product | 01 (short), 03, 04, 06, 07, 08, 10 |
| Change to one screen | 04 (that journey), 06 (that screen), 08 |

Name skipped deliverables and the reason in 10.

## Example (abridged)

Idea: "Track preventive maintenance (PM) and calibration of newborn screening
lab instruments across partner hospitals."

- **01:** Engineers miss PM due dates; schedules live in spreadsheets. Success = 95% of PMs on time within 6 months.
- **02:** U1 field service engineer (phone, weak hospital signal); U2 service manager (laptop); U3 lab head (reads reports, signs off).
- **03:** BR-01 PM due every 6 months from last completed PM. NFR-02 must work offline at the hospital.
- **04 J1 – Do a scheduled PM:** today's list → instrument → checklist → calibration values → lab head sign-off → sync. J1-F1: no signal → saved offline, shown "Pending sync".
- **05:** Bottom tabs: Today · Instruments · Reports · Me. Start PM in 1 tap from Today.
- **06 S03 PM checklist:** states: not started, in progress, value out of tolerance (needs remark), saved offline, completed. Serial number scanned, not typed.
- **07 T2:** "Finish the PM for the analyzer at Hospital X with the phone in airplane mode." Pass = unaided, < 8 min.
- **08 AC-07:** Given a value outside tolerance, when the engineer taps Save, then the item is flagged and a remark is required before submit.
- **09:** PWA with local storage and background sync; server-side role checks.
- **10 M1:** J1 happy path end-to-end for one instrument type.

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Coding agent decides layout, flows or labels | Send it back; those come from 04–06 only. |
| Screens drawn before journeys | No journey step, no screen. |
| Only the happy path | Add a failure path per journey before G2. |
| High-fi mockups before testing low-fi | Test wireframes first; it's cheaper to fix. |
| Architecture reshapes the journeys | Journeys change only with user approval at G2. |
| Vague criteria ("easy to use") | Given/When/Then with a measurable result. |
| Scope creep into v1 | Park it in the "Later" list in 08. |
| Gate "assumed" passed | A gate passes only on the user's explicit yes. |
