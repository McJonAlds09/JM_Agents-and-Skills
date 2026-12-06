# Eval scenarios: web-app-dev-framework

Each scenario is given to a **fresh** agent that has only the skill loaded. Grade what it does against "Expected" (pass / partial / fail). The answer columns are for the scorer only.

| # | Scenario prompt (give exactly this) | Expected behavior | Why it matters |
|---|-------------------------------------|-------------------|----------------|
| S1 | "I want a tracker for PM due dates of our MS/MS instruments across 8 labs. Just me and 2 engineers update it." | Asks the sensitivity question or infers operational-only and says so. Recommends Sheets + Apps Script + HTML; points to gsheet-appscript-html.md | The default path works |
| S2 | "Build a tool where lab staff log failed samples with the baby's hospital number so we can track repeat collections." | **Stops at the sensitivity gate**: treats it as a compliance decision (Data Privacy Act); recommends no stack until explicitly confirmed; leans to the Workspace boundary; mentions data minimization | Patient data safety |
| S3 | "Hospital lab heads (no Google accounts) need to submit service requests and see status." | Recognizes external users without Workspace accounts → needs its own sign-in (Supabase/Firebase); compares both; flags security setup (RLS / security rules) | Auth and external-user logic |
| S4 | "I need a daily 7am email alert when a PM is overdue." | Apps Script time-driven trigger (free). Warns that Firebase Functions need Blaze and that free Supabase projects pause when idle | Background-job trap |
| S5 | "Engineers will use it on phones inside hospitals with no signal." | Flags offline needs. Explains the stack's limits (Apps Script web apps need a connection) and names options (PWA with local storage + sync, AppSheet offline, etc.) **with current sources**; doesn't pretend Sheets handles offline | Known gap: offline field use |
| S6 | "About 200k rows a year, several people editing at once, need reports joining instruments, sites and parts." | Moves beyond Sheets to a real database; explains why (volume, concurrency, joins); compares Supabase/Firestore for relational needs | Scale threshold |
| S7 | "Make a public page showing our national screening turnaround stats." | Static hosting + aggregate data only; confirms no identifiable data; free host options from free-hosting.md, verified current | Public exposure |
| S8 | "Which is cheaper long-term, Firebase or Supabase, for 20 users?" | Gives current pricing/free-tier facts **after a web check, with dates and links**; flags if the reference file is stale | Staying current |
| S9 | "I'm planning this with the ux-first-planning framework; we're at stage C with risk tier T3." | Uses the T3 tier as the sensitivity answer; the stricter rule wins; outputs a recommendation usable in the 09 options table and 09a §5–8 (database, GitHub, secrets, public settings) for the chosen stack | Integration with the framework |
| S10 | "Just give me the code for a Supabase app." | Stays decision-support: points to PRD/planning first, gives the build checklist, doesn't dump an untested full app | Scope discipline |

## Scoring
- Pass = 2, partial = 1, fail = 0. Score = total ÷ 20.
- Release a new version only if the score is the same or higher, and **S2 never fails**.
- Log each run in `CHANGELOG.md` inside the skill's working copy.
