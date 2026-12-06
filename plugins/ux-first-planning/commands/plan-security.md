---
description: Security & privacy audit of a plan and/or the live project - data, database, GitHub settings, secrets/API keys, public exposure. Usage - /plan-security [project-slug] [plan|code|all]
argument-hint: [project-slug] [plan|code|all]
---

**Framework folder (`<FW>`):** the folder that contains the `software-planning-framework` SKILL.md. Find it once with Glob: `.claude/skills/software-planning-framework/SKILL.md` in the project first, then `~/.claude/**/software-planning-framework/SKILL.md` (user or plugin install). Templates are in `<FW>/templates/`, checklists in `<FW>/checklists.md`.

Input: $ARGUMENTS (default scope: all)

Run the security-privacy subagent in audit mode.
- **plan:** review `docs/plan/<project-slug>/09a-security-and-privacy.md` (create it if missing) against the "09a" section of `<FW>/checklists.md`.
- **code:** audit this repository and its connected services:
  - secrets in the code and git history;
  - `.gitignore`;
  - keys exposed to the browser;
  - dependencies;
  - GitHub settings;
  - database policies (RLS) and storage buckets;
  - hosting and preview protection, CORS, headers and sharing links.
- **all:** both.

Then show the user:
- a findings table (severity, area, finding, evidence location, fix), Critical first;
- the 3 most important actions;
- the settings that must be checked by hand, and where to find them.

Never display secret values. Change nothing without asking; for key rotation or git-history rewrites, explain the steps and let the user decide.
