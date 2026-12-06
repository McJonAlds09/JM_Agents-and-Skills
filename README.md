# AI Software Planning Framework (UX-First) for Claude Code

**Start here: [docs/USER-GUIDE.md](docs/USER-GUIDE.md)**, the step-by-step guide.

Takes an idea through product discovery, a deep UX phase, architecture, build, QA,
launch and training, with a **review score and a human approval gate after each
stage**. The coding agent builds only what was approved.

## Install (globally, once per computer)

This repo is a Claude Code **plugin marketplace**. Install the plugin once, and
`/plan`, the agents and the skill work in **every project** on that computer.

In Claude Code (terminal, desktop app or VS Code), type:

```
/plugin marketplace add McJonAlds09/JM_Agents-and-Skills
/plugin install ux-first-planning@jm-tools
```

Or in a terminal:

```bash
claude plugin marketplace add McJonAlds09/JM_Agents-and-Skills
claude plugin install ux-first-planning@jm-tools
```

- **Check it loaded:** type `/` and look for `/plan` (it may also appear as `/ux-first-planning:plan`); run `/agents` to see the 11 agents.
- **Update after changes are pushed:** `/plugin marketplace update jm-tools`
- **Private repo:** this works as long as your computer's git can clone the repo (signed in with GitHub CLI `gh auth login`, or an SSH key).
- **Anyone who opens this repo** in Claude Code is offered the plugin automatically (`.claude/settings.json`).

### claude.ai chat, desktop chat and Cowork (skills only)
Upload the zips in `dist/` in **claude.ai → Settings → Capabilities → Skills**: `software-planning-framework`, `benchmark-library` and `framework-improvement`.
There, agents and slash commands aren't available, so Claude plays each role itself, with the same stages and gates.

### Works with your other skills
- **web-app-dev-framework:** used automatically in stage C to choose the stack (Apps Script, Firebase, Supabase, static hosting), with its patient-data sensitivity check.
- **`/security-review`:** Claude Code's built-in review, run on every milestone.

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
| `/plan-benchmark <slug> [04]` | Compare with best-in-class work (+ UX review for 04–07) |
| `/library-add <screens\|url\|repo\|doc>` | Add great work to the benchmark library |
| `/framework-eval` | Test the reviewers on plans with planted defects |
| `/framework-improve` | Run the improvement cycle: signals → scorecard → proposals → tested release |
| `/skill-improve [skill]` | Auto-improve a skill (default: web-app-dev-framework): tests, fact check, benchmark, new zip |
| `/plan-build <slug> [M1]` | After G4: build a milestone → code + security review → QA |
| `/plan-security [slug] [plan\|code\|all]` | Security & privacy audit: data, database, GitHub settings, API keys, public exposure |

You can also talk to an agent directly, for example:
*"Use the ux-researcher agent to draft journeys for docs/plan/pm-tracker."*

## Benchmarking and continuous improvement (v1.1)

**Benchmark against the best.** At gates G1–G3 the **benchmark-reviewer** compares
your plan with a graded library of best-in-class work. At G2 the **ux-reviewer**
adds an expert UX review (usability heuristics, WCAG 2.2 accessibility, proven
patterns). Every finding names its source and its quality tier:
- **A:** standards and research-backed guidance (GOV.UK, NHS, WCAG, OWASP);
- **B:** top frameworks and design systems;
- **C:** your paid courses and books, kept local;
- **D:** screenshots.

**Grow the library:**
```
/library-add ~/Downloads/screens/*.png        # screenshots of excellent apps or competitors
/library-add https://example.com/great-form    # captured at desktop and mobile sizes, then distilled
/library-add owner/repo                        # a high-quality repo
/library-add "Notes from <course or book>"      # paid material stays in ~/.claude/benchmarks/
```
Each source is graded, licence-checked and turned into **checkable rules** (pattern
and exemplar cards). Paid or private material never goes into the repo.

**Keep improving:**

| Step | What happens | Command |
|------|--------------|---------|
| Capture | Every gate logs a signal (send-backs, reviewer misses, friction, escaped defects) | automatic |
| Measure | Reviewers are tested on plans with planted defects; recall and precision go to the scorecard | `/framework-eval` |
| Benchmark | Gap maps show which best-in-class rules the templates still miss | `/plan-benchmark` |
| Propose → Test → Release | Top problems become change proposals, evaluated before and after, versioned in CHANGELOG | `/framework-improve` |

Suggested cadence: `/framework-improve` after every project; a monthly scan for new sources; a quarterly pruning of heavy sections.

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
| ux-reviewer | Expert UX review at G2: heuristics, accessibility, pattern conformance |
| benchmark-reviewer | Gap table and score against best-in-class work (G1–G3) |
| library-curator | Turns screenshots, URLs, repos and documents into graded, checkable cards |

## Tips

- **Approve explicitly.** Nothing moves on without your "yes".
- **Bring real evidence:** interview notes, photos of logbooks, current spreadsheets. The plan is only as good as its input.
- **Test the wireframes with 3–5 real users** (for example engineers or lab staff) before asking for polished designs.
- **Changing your mind after approval is fine.** Use `/plan-change` so everything downstream stays consistent.
- `docs/framework-audit.md` explains how this framework compares with spec-kit, BMAD, OpenSpec, GSD and others.

## Files

```
.claude-plugin/marketplace.json        marketplace "jm-tools"
.claude/settings.json                  offers the plugin to anyone opening this repo
plugins/ux-first-planning/
├── .claude-plugin/plugin.json
├── commands/   plan, plan-status, plan-review, plan-change, plan-build, plan-security
├── agents/     product-analyst, ux-researcher, ui-designer, solution-architect,
│               security-privacy, developer, qa-engineer, plan-reviewer
└── skills/software-planning-framework/
    ├── SKILL.md        the process
    ├── checklists.md   the review criteria per deliverable
    └── templates/      00–12, 09a security, CP change proposal
plugins/ux-first-planning/skills/benchmark-library/      sources, exemplar & pattern cards, capture script
plugins/ux-first-planning/skills/framework-improvement/  the improvement loop
plugins/ux-first-planning/evals/                         fixtures with planted defects
plugins/ux-first-planning/CHANGELOG.md
improvement/                                             scorecard and framework change proposals
dist/*.zip                                               skill-only uploads for claude.ai
```
