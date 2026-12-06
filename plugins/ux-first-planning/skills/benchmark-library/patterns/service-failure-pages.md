# Pattern: Service failure pages (problem with the service, unavailable, not found)

**Source:** A-GOVUK-DS (github.com/alphagov/govuk-design-system @c9298e1), tier A · **Licence:** MIT, © Crown · **Mode:** Distilled from guidance · **Checked:** 2026-12-06
**Use for:** server errors, outages, and broken or expired links: the "server error" failure type in 04.

## Rules (checkable)
| ID | Rule | Check |
|----|------|-------|
| P-FAIL-01 | **One page for all unexpected problems.** Log every error and fix it quickly. If it can't be fixed fast, switch to a "service unavailable" page. | Single error page in 06; logging in 09 |
| P-FAIL-02 | Heading "Sorry, there is a problem with the service", then "Try again later." **No codes** (500, "bad request"), no "technical difficulties", no breadcrumbs, no red warning text. | Microcopy check |
| P-FAIL-03 | **Say what happened to the user's answers** if they were mid-transaction. | The text covers saved data |
| P-FAIL-04 | **Keep entered information** for a reasonable time, so the user can resume with it pre-filled. | Specified in 09 (drafts saved) |
| P-FAIL-05 | Give contact information (numbers and opening hours, or a link to them) and an alternative way to get the job done. | Present |

## Fit for field engineers
"Offline" is not a service failure. Treat it as a normal state with saved drafts and sync (see 04 J1-F1), not as an error page.
