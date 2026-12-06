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
