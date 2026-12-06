# 04 · User Journeys

One section per Must-priority job. Each step gets an ID (`J1.1`) used later by
wireframes and acceptance criteria.

## J1 · <journey name>  (User: U1, Job: JTBD1)

**Trigger:** <what starts it>   **End state:** <what "done" looks like>

**Start state:** <where the user is, what is true> · **Goal state:** <observable result>
**Task budget (happy path):** taps/clicks ≤ <n> · fields typed ≤ <n> · screens ≤ <n> · time ≤ <n> min
**First-time vs returning:** <where the paths differ: onboarding, empty states, remembered choices>
**Spans several sessions?** <No / Yes → use a task list with statuses (pattern multi-step-tasks)>

| Step | User does | System does | User thinks / feels | Taps | Fields (chars) | Waits | Decisions | Screen (filled in 06) |
|------|-----------|-------------|---------------------|------|----------------|-------|-----------|------------------------|
| J1.1 | <...> | <...> | <...> | | | | | S?? |
| **Total** | | | | | | | | vs budget: ✓ / ✗ |

Mark the **value moment** (the step where the user gets the benefit) with ★.
**Estimated time (Keystroke-Level Model):** keystroke 0.28 s · point 1.1 s · click 0.2 s · hand move 0.4 s · think 1.35 s · plus waits = <n> s.
**Reductions considered:** remove · default/pre-fill · defer · merge · change the input · shorten the route · remove waits · keyboard · remove context switches → <what was applied>

### Failure paths
Check every step against each type; record the ones that apply:
no network / slow network · invalid input · server error · interrupted (call, app closed) ·
session expired mid-task (is input kept?) · double submit · refresh, back or deep link mid-task ·
permission denied · empty data · conflicting edit by another user.
A **dead end** (no way forward or back) blocks gate G2.

| ID | What goes wrong | At step | What the user sees | How they recover |
|----|-----------------|---------|--------------------|------------------|
| J1-F1 | <no network / wrong input / interrupted / no permission> | J1.? | <...> | <...> |

## Assumptions
- [ASSUMED] <...>

## Open questions
- <...>
