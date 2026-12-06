# test_JM_RP — AI Software Planning Framework (UX-First)

A reusable Claude Code setup for taking an idea → approved product + UX design →
system design → build → QA, with **human approval gates** between stages.
The coding agent builds only what was approved; it never decides product or UX.

## What's here

```
.claude/
├── skills/software-planning-framework/
│   ├── SKILL.md          # the process, gates, UX deep dive, quality bar, example
│   └── templates/        # 01–11 deliverable templates
└── agents/
    ├── project-orchestrator.md   # runs the stages, stops at each gate
    ├── product-analyst.md        # 01 brief · 02 users · 03 PRD · 08 acceptance criteria
    ├── ux-researcher.md          # 04 journeys · 05 IA/navigation · 07 usability tests
    ├── ui-designer.md            # 06 wireframes, prototype, design system
    ├── solution-architect.md     # 09 system design
    ├── developer.md              # builds one approved milestone at a time
    └── qa-engineer.md            # 11 QA, UAT, release decision
```

## Stages and gates

| Stage | Deliverables | Gate |
|-------|--------------|------|
| A Discovery & requirements | 01, 02, 03 | G1 |
| B UX research & design | 04, 05, 06, 07 | G2 |
| C Acceptance & architecture | 08, 09 | G3 |
| D Implementation planning | 10 | G4 |
| E Build & verify | code, 11 | G5 release |

## How to use

In Claude Code, from this repo (or copy `.claude/` into any project):

- Start everything: *"Use the project-orchestrator agent to plan a tool for &lt;idea&gt;."*
- Or just the skill: `/software-planning-framework` then describe the idea.
- Deliverables are written to `docs/plan/`.
