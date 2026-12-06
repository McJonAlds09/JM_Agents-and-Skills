# Pattern: Errors and validation

**Source:** A-GOVUK-DS (github.com/alphagov/govuk-design-system @c9298e1), tier A · **Licence:** MIT, © Crown · **Mode:** Distilled from guidance · **Checked:** 2026-12-06
**Use for:** every input screen and every error message (06 microcopy, 08, 11).

## Rules (checkable)
| ID | Rule | Check |
|----|------|-------|
| P-ERR-01 | Validation refuses only information that can't be correct, is too ambiguous to use, or is required and missing. Accept different unambiguous formats. | Validation rules listed per field |
| P-ERR-02 | **Ignore unwanted characters** (spaces, hyphens, brackets, stray punctuation) in numbers and codes (serial numbers, lot numbers, sample IDs, phone numbers), and before or after answers. | Serial and ID fields strip spaces and hyphens |
| P-ERR-03 | **Validate on submit, not when the user leaves a field.** Avoid validating while the user is still typing unless research shows it helps. | Validation timing specified |
| P-ERR-04 | On error: show the page again **with the answers as the user entered them** (passing and failing). Show an **error summary at the top with focus moved to it**, a message next to each field, and "Error: " prefixed to the page title. | 06 error state shows all four |
| P-ERR-05 | **Never clear fields** when showing an error. | Stated in 06 |
| P-ERR-06 | The message says **what went wrong and how to fix it**, using the field's own label words ("Enter the calibration value for Channel 2"). | Each error message pairs with a label |
| P-ERR-07 | Plain language. **No jargon or codes** ("error 0x0000", "form post error"), no "forbidden/illegal/you forgot", **no "please" or "sorry"**. | Microcopy review |
| P-ERR-08 | **Don't use validation errors for eligibility, permissions or service problems**; use a dedicated page explaining what to do (see service-failure-pages). | Permission-denied is a state or page, not a field error |
| P-ERR-09 | Use standard messages for each field type, consistently. | Error message catalogue in 06 |

## How to apply
- **06 microcopy:** keep an error-message catalogue: field, rule broken, message.
- **08 example:** *Given the engineer enters "ABC-123 45" as a serial number, when they tap Save, then it is accepted as "ABC12345".*
- **11:** tests for kept input, focus on the summary, the title prefix, and no cleared fields.
