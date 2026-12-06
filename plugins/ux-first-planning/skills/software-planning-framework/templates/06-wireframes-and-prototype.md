# 06 · Wireframes, Prototype & Design System

## Screens
One block per screen. Start low fidelity (layout and content). Move to high
fidelity only after the usability test (07) on wireframes passes.

### S01 · <screen name>
**Used in:** J1.1, J1.2   **User:** U1   **Device:** <phone / desktop>
**Figma / image:** <link or "none yet">

```
┌──────────────────────────┐
│ <Header / title>          │
│ <main content>            │
│ [ Primary action ]        │
└──────────────────────────┘
```

**Content & fields:** <field — type — required? — validation — default>
**Primary action:** <one>   **Secondary actions:** <...>
**Feedback:** <how the user knows the action worked>

| State | What the user sees |
|-------|--------------------|
| Empty | <...> |
| Loading | <...> |
| Error | <message text + recovery action> |
| Success | <...> |
| Too much data | <paging / search / filter> |
| Offline (if relevant) | <...> |

## Coverage check
| Journey step | Screen |
|--------------|--------|
| J1.1 | S01 |

## Data-entry minimization
| Screen | Field | Can it be defaulted, scanned, picked or skipped? |
|--------|-------|--------------------------------------------------|

## Clickable prototype
- Tool / link: <Figma prototype, HTML mock>
- Journeys covered: <J1, J2>

## Microcopy
| Rule | Standard |
|------|----------|
| Tone | <e.g. plain, polite, direct> |
| Languages | <English / Filipino / both; who checks translations> |
| Button labels | Verb + object ("Save PM", not "OK") |
| Error messages | What happened + what to do next, no codes ("No signal. Your PM is saved and will send when you're back online.") |
| Confirmations | Say what was done ("PM for Analyzer 2 submitted") |
| Empty states | Why it's empty + the next action |

**Error message catalogue** (see library pattern errors-and-validation):
| Field | Rule broken | Message (what went wrong + how to fix, using the label's words) |
|-------|-------------|------------------------------------------------------------------|

Validate on submit; keep what the user entered; error summary at the top with focus; "Error: " in the page title; no codes, "please" or "sorry".

**Check answers & confirmation** (pattern check-answers-and-confirmation): before submit, a check page with a "Change" link per answer. The confirmation shows the reference number, what happens next, contact details, next links, and a way to save a record.

**Glossary** (one word per concept, same as 05 labels):
| Term | Meaning | Don't use |
|------|---------|-----------|

## Security & privacy UX
| Item | Design |
|------|--------|
| Sign-in / sign-out / MFA | <screens> |
| What each role can see (masked fields, hidden actions) | <...> |
| Session timeout | Warning, then re-login that keeps the user's input |
| Privacy notice / consent at data collection | <screen, text> |
| Permission-denied state | Says what's not allowed and who to ask |
| Errors | No system details, codes or data from other users |

## Design system (approved before build)
| Token / component | Value / rule |
|-------------------|--------------|
| Colors (primary, danger, success, text, surface) | <...> |
| Type scale | <...> |
| Spacing unit | <...> |
| Buttons, inputs, lists, dialogs, toasts | <link or spec> |
| Error & empty-state patterns | <...> |

## Open questions
- <...>
