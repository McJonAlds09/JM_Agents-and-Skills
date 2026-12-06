---
description: Add high-quality work to the benchmark library - screenshots, a URL, a GitHub repo, a template, document, course or book - distilled into checkable cards with grading and licence checks. Usage - /library-add <paths, URL, owner/repo or description>
argument-hint: <screenshots | url | owner/repo | document>
---

Input: $ARGUMENTS

Run the **library-curator** subagent on the input. If the user attached or pasted screenshots, save them first:
- to `~/.claude/benchmarks/screens/` if they are private or from paid sources;
- otherwise to the project's `docs/plan/<slug>/benchmarks/`.

Then pass the file paths to the curator.

Show the user:
- the source grade (tier) and the licence decision (shared library or local only);
- the cards created, with their rule IDs;
- the rules the curator recommends promoting into the framework (as draft FW-CPs).

Ask before committing anything to git.
