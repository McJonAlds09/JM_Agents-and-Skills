# AI Software Planning Framework (UX-First) for Claude Code

Takes an idea through product discovery, a deep UX phase, architecture, build, QA,
launch and training, with a **review score and a human approval gate after each
stage**. The coding agent builds only what was approved.

## Setup

**Use it in this repo:** open the repo in Claude Code (CLI, desktop, web or the
VS Code extension). The commands and agents load automatically.

**Use it in another project:** copy the `.claude/` folder into that project's root:

```bash
cp -r .claude /path/to/other-project/
```

**Use it in every project:** copy the folders into your user config instead:

```bash
cp -r .claude/skills/* ~/.claude/skills/
cp .claude/agents/* ~/.claude/agents/
cp .claude/commands/* ~/.claude/commands/
```

To check it loaded, type `/` in Claude Code and look for `/plan`, or run `/agents`
and look for the seven agents listed under "The team" below.

## Quick start

```
/plan PM and calibration tracker for newborn screening instruments
```

Claude then:
1. Creates `docs/plan/<project-slug>/` and asks you about your project principles (offline use, privacy, language).
2. **Stage A:** asks discovery questions and gives you an interview guide to use with real users. Paste your notes back in; spreadsheets and forms you use today are useful too.
3. Has the **plan-reviewer** score the drafts, fixes anything weak, then stops at **Gate G1** with a summary.
4. Waits for you. Reply **"approve"**, or give corrections.
5. Repeats this for each stage until release, then launch and training.

Work can stop at any time. In a new session, run `/plan <project-slug>` and it
resumes from `00-status-and-decisions.md`.

## Commands

| Command | Use when |
|---------|----------|
| `/plan <idea or slug>` | Start a new plan or continue one |
| `/plan-status [slug]` | See the stage, gates, open questions and next step |
| `/plan-review <slug> [04]` | Get an independent score of the plan or one deliverable |
| `/plan-change <slug> <change>` | Change something already approved, or add a v2 feature |
| `/plan-build <slug> [M1]` | After G4: build a milestone → code + security review → QA |
| `/plan-security [slug] [plan\|code\|all]` | Security & privacy audit: data, database, GitHub settings, API keys, public exposure |

You can also talk to an agent directly, for example:
*"Use the ux-researcher agent to draft journeys for docs/plan/pm-tracker."*

## The stages

| Stage | Deliverables (in `docs/plan/<slug>/`) | Gate |
|-------|---------------------------------------|------|
| Setup | 00 principles, status & decisions, traceability | with G1 |
| A Discovery | 01 product brief · 02 users, jobs & research · 03 requirements | G1 |
| B UX (deep dive) | 04 journeys + failure paths + task budgets · 05 navigation · 06 wireframes, microcopy, prototype, design system · 07 usability tests | G2 |
| C Acceptance & architecture | 08 acceptance criteria & v1 scope · 09 system design · 09a security & privacy | G3 (security sign-off) |
| D Implementation plan | 10 roadmap & handoff · full traceability | G4 |
| E Build & verify | code · 11 QA, readiness & UAT | G5 |
| F Launch & learn | 12 rollout, data migration, training, adoption, review, retrospective | G6 |

Smaller jobs run fewer stages. The "Scaling" table in the skill lists which.

## The team

| Agent | Role |
|-------|------|
| `/plan` (orchestrator) | Runs the stages in the main chat, delegates, and stops at each gate |
| product-analyst | 01, 02, 03, 08, 12 |
| ux-researcher | 04, 05, 07 |
| ui-designer | 06 |
| solution-architect | 09, and reviews 10 |
| developer | Builds one approved milestone at a time, test-first |
| security-privacy | 09a: data classification, Data Privacy Act, threat model, database / GitHub / API key / public-settings security, incident response |
| qa-engineer | 11, including tests that fail if a task takes more taps or fields than its budget |
| plan-reviewer | Scores every gate against `checklists.md` and finds gaps across documents |

## Tips

- **Approve explicitly.** Nothing moves on without your "yes".
- **Bring real evidence:** interview notes, photos of logbooks, current spreadsheets. The plan is only as good as its input.
- **Test the wireframes with 3–5 real users** (for example engineers or lab staff) before asking for polished designs.
- **Changing your mind after approval is fine.** Use `/plan-change` so everything downstream stays consistent.
- `docs/framework-audit.md` explains how this framework compares with spec-kit, BMAD, OpenSpec, GSD and others.

## Files

```
.claude/
├── commands/   plan, plan-status, plan-review, plan-change, plan-build
├── agents/     product-analyst, ux-researcher, ui-designer, solution-architect,
│               developer, qa-engineer, plan-reviewer
└── skills/software-planning-framework/
    ├── SKILL.md        the process
    ├── checklists.md   the review criteria per deliverable
    └── templates/      00–12 plus CP-change-proposal
```
