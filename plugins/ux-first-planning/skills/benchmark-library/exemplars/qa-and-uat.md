# Exemplar: QA, UAT & release (11)

**Sources:**
- B-GSD (UAT, verification-report)
- B-PES (flow-test, ux-review, launch-review)
- A-OWASP10 (registered)

**Checked:** 2026-12-06

| ID | Element | Check | Seen in |
|----|---------|-------|---------|
| X-QA-01 | **UAT log per test**: the expected observable behavior, the result, and the **user's verbatim response** for issues | Expected/result/verbatim columns | B-GSD UAT |
| X-QA-02 | **UAT session status** (testing / partial / complete / diagnosed) so a session can resume | Status present | B-GSD UAT |
| X-QA-03 | **Flow tests with a UX budget**: they fail when the happy path needs more clicks, fields or loads than allowed | Budget assertions exist | B-PES flow-test |
| X-QA-04 | **UX regression review on every change**: flow cost before and after, missing states, accessibility, design-system drift, missing analytics | Review per PR or milestone | B-PES ux-review |
| X-QA-05 | **Launch review against the brief**: trust the data first, then the metric vs. target, the funnel and the first broken step | 12 review uses this order | B-PES launch-review |

## Map to our template (11, 12)
| Element | Status |
|---------|--------|
| X-QA-01 | covered (v1.1) |
| X-QA-02 | covered (v1.1) |
| X-QA-03 | covered (task budget row) |
| X-QA-04 | partly (code + security review only) |
| X-QA-05 | covered (v1.1) |
