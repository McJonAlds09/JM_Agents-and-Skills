# Pattern: Forms and question pages

**Source:** A-GOVUK-DS (github.com/alphagov/govuk-design-system @c9298e1), tier A · **Licence:** MIT, © Crown · **Mode:** Distilled from guidance · **Checked:** 2026-12-06
**Use for:** any data-entry screen (PM checklists, calibration values, sign-offs, request forms).
**Adapt for field use:** on phones with weak signal, "one thing per page" trades fewer errors for more page loads. Test it against an offline single-page checklist (07).

## Rules (checkable)
| ID | Rule | Check |
|----|------|-------|
| P-FORM-01 | Ask only for information you really need. Know why you ask each question (question protocol). | Each field in 06 traces to an FR or a "why needed" entry in 03 |
| P-FORM-02 | Mark optional fields "(optional)". **Never mark mandatory fields with asterisks.** | No asterisks in 06 wireframes |
| P-FORM-03 | Allow "I don't know" / "Not sure" where it is a valid answer. | Questions that can't always be answered have this option |
| P-FORM-04 | Ask for a piece of information **only once** per journey; pre-fill, or offer carried-forward answers. | No repeated fields across a 04 journey |
| P-FORM-05 | A back link on every question page; **don't break the browser or device back button** (it returns to the previous page in its last state). After a do-once action (submit), back shows a sensible message. | Back behavior specified in 06 |
| P-FORM-06 | **Start with one question per page.** The page heading is specific to that page and never repeated across pages. | Headings unique; multi-question pages justified |
| P-FORM-07 | Use the question's label or legend as the page heading (screen readers hear it once). | Noted in 06 accessibility |
| P-FORM-08 | Make clear why each question is asked (hint text where needed). | Hint present for non-obvious questions |
| P-FORM-09 | Add a progress indicator only if research shows it helps. | Not added by default |

## How to apply
- **03:** add a "why needed" column for each data field (P-FORM-01).
- **06:** list for each screen its fields (optional or not), its hint text and its back behavior.
- **08 example:** *Given a PM checklist page, when the engineer reaches it from the instrument page, then serial number and site are pre-filled and not asked again.*
- **11:** a test that no journey asks for the same field twice.
