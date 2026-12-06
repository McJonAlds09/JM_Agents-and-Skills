# Pattern: Check answers and confirmation

**Source:** A-GOVUK-DS (github.com/alphagov/govuk-design-system @c9298e1), tier A · **Licence:** MIT, © Crown · **Mode:** Distilled from guidance · **Checked:** 2026-12-06
**Use for:** the end of a transaction (submit a PM, a service report or a parts request).

## Rules (checkable)
| ID | Rule | Check |
|----|------|-------|
| P-CHK-01 | Show a **check-answers page right before submitting** small and medium transactions. For large multi-section ones, consider one per section, and test it. | Present in 06 for each submit journey |
| P-CHK-02 | Make it clear **the transaction isn't complete until they confirm**. The submit button names the action ("Submit PM report", not "Submit" or "OK"). | Button label is verb + object |
| P-CHK-03 | A **"Change" link per answer or section** returns to the pre-filled page, then **back to check answers**, without repeating the journey. | Change flow specified |
| P-CHK-04 | Show skipped optional answers as **"Not provided"**. Show only relevant sections. | Specified |
| P-CON-01 | The confirmation page includes **a reference number, what happens next and when, contact details, likely next links, a feedback link, and a way to save a record** (e.g. PDF). | All 6 items in 06 |
| P-CON-02 | Don't put interactive elements inside the coloured confirmation panel (accessibility). | Specified |
| P-CON-03 | Support users who **bookmark or revisit the confirmation** as a receipt. | Revisit behavior specified |

## How to apply
- **04:** the journey's value moment is usually the confirmation, so mark it as the climax.
- **08 example:** *Given a submitted PM, when the confirmation shows, then it displays the PM reference, the next due date, and a "Download PDF report" action.*
