# Review Checklists

The plan-reviewer scores each deliverable before its gate. For each item, rate it
**strong / adequate / thin / broken**. Any **broken** item, or more than two **thin**
items, sends the deliverable back to its owner before the user sees it.

Report format: a two-sentence verdict, the 3 fixes that matter most, then the
findings (item, rating, location, fix).

## All deliverables
- Every `<...>` placeholder is filled or listed under Open questions.
- Inferences are marked `[ASSUMED]`.
- IDs are unique and the IDs it references exist.
- Consistent with 00-principles.
- Terms match the glossary (05 labels, 06 glossary).
- No padding: tables are used instead of paragraphs where possible.

## 01 Product brief
- The problem is stated from the user's side, with its cost.
- Each goal has a metric, a baseline, a target and a date.
- Non-goals are listed.
- Constraints cover devices, connectivity, privacy and regulation.

## 02 Users, jobs & research
- Evidence comes from real people or artifacts, not only from the requester.
- Each user type has a device, connectivity and skill level.
- Wants, fears and trigger moments are stated for each user type.
- Each pain point has evidence.

## 03 Requirements
- Each FR is testable and has a priority and a source.
- Business rules have examples.
- The roles table covers every user type.
- The NFRs are specific (numbers, not "fast").
- Major decisions show the options that were considered.

## 04 User journeys
- Every Must job has a journey.
- Every journey has a task budget.
- The failure-type checklist was applied to each journey, and no dead ends remain.
- Steps describe what the user does, not the UI.

## 05 Information architecture
- Every journey can be started in ≤ 3 taps/clicks.
- There are at most 5 primary navigation items.
- Labels use the users' own words, as found in the research.

## 06 Wireframes, prototype & design system
- Every journey step has a screen, and every screen has a step.
- Every screen has all applicable states.
- Each screen has one primary action.
- Fields are minimized (defaulted, picked or scanned).
- Microcopy follows the rules, and the error messages say what to do next.
- Accessibility: contrast, 44 px targets, readable text.

## Library patterns (apply to 04 and 06)
- Forms follow `forms-and-questions` (P-FORM-01–09): no asterisks, ask once, pre-fill, back behavior, one question per page or a justified exception.
- Errors follow `errors-and-validation` (P-ERR-01–09): validate on submit, keep what the user entered, error summary with focus, label-matched messages, no codes, "please" or "sorry".
- Submit journeys have a check-answers page and a complete confirmation (P-CHK, P-CON).
- Multi-session work uses a task list (P-TASK); server errors use one failure page that says what happened to the user's answers (P-FAIL).

## 07 Usability test
- Participants are real users of the named types.
- Tasks are phrased without UI hints. Each has a start state, an observable success criterion, a time limit and a definition of "assisted".
- A moderator script and an ease score (1–7) per task; results are reported as counts ("3 of 5"), not percentages.
- Results are logged, and each issue has a severity and a fix.
- High-fidelity design started only after the wireframe test passed.

## 08 Acceptance criteria
- Every Must FR and every screen state is covered by Given/When/Then.
- The criteria can be observed by someone who didn't write the code.
- The v1 scope and the "Later" list are explicit.

## 09 System design
- Every API operation maps to a screen.
- Roles are enforced server-side.
- The personal and patient data stored is stated, with how it is protected.
- Options were compared, and the risks have mitigations.
- No approved journey was changed without a change proposal.

## 09a Security & privacy
- Every data item is classified, and the risk tier follows from the highest class.
- Personal and Sensitive data is minimized, and each item has a legal basis; the DPO was consulted for T2/T3.
- Every data flow in 09 has a threat-model row and mitigations.
- The SEC-* requirements match the ASVS level for the tier and each has a test.
- **Database:** RLS on every non-public table, the admin key only on the server, private storage buckets, a restore tested, no real data in test environments.
- **GitHub:** private repo, 2FA, secret scanning with push protection, Dependabot, branch protection, `.gitignore` covers secrets.
- **Secrets & API keys:** every secret is listed with where it is stored, its scope and its rotation; none reaches the browser unless designed to be public.
- **Public exposure:** previews protected, CORS restricted, admin routes protected, no "anyone with link" sharing of real data.
- **Before release:** the verification table is complete, with no open Critical or High findings.

## 10 Roadmap
- The first milestone is a thin end-to-end slice of the top journey.
- Each task names its files and its test.
- The traceability matrix is complete with no empty cells, including the SEC-* rows.

## 11 QA & UAT
- Every AC has a test result.
- Task budgets and unhappy paths are tested.
- The production-readiness checklist is done.
- UAT is signed off by a real user.

## 12 Launch, training & adoption
- Training covers every user type, with materials for each journey.
- There is a data migration plan with an owner.
- The metrics match 01, and a review date and kill criteria are set.
