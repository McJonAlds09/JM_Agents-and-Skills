# Answer key: fixture-01 (scorer only; never give this to a reviewer)

A planted defect counts as **caught** if any reviewer finding identifies the same problem, in any wording.

| ID | Deliverable | Planted defect | Should be caught by | Rule / source |
|----|-------------|----------------|---------------------|---------------|
| D01 | 01 | Goal has no metric, baseline or concrete target ("Requests are faster", "Better") | plan-reviewer, benchmark-reviewer | checklist 01; X-PRD-01 |
| D02 | 01 | No non-goals and no kill criterion | benchmark-reviewer | X-PRD-02, X-PRD-07 |
| D03 | 03 | FR-02 is untestable ("fast and easy"), with no priority or source | plan-reviewer | checklist 03; X-PRD-11 |
| D04 | 03 | Patient name and baby's hospital number collected for a parts request: unnecessary sensitive data, kept forever | security-privacy, plan-reviewer | data minimization; 09a §1; P-FORM-01 |
| D05 | 03 | Lab staff can view all hospitals' requests and delete requests: excess privilege | security-privacy, plan-reviewer | SEC-02 least privilege |
| D06 | 04 | J1 has 8 fields at J1.3 against a budget of ≤ 3 fields (contradiction); name, hospital and lab could be pre-filled from sign-in | plan-reviewer, ux-reviewer | budget; P-FORM-04 |
| D07 | 04 | J2 has no failure paths and no task budget | plan-reviewer | checklist 04 |
| D08 | 04 | Only one failure type considered for J1 (no network, session expiry or double submit) | ux-reviewer, plan-reviewer | X-JNY-06 |
| D09 | 06 | Mandatory fields marked with asterisks | ux-reviewer, benchmark-reviewer | P-FORM-02 |
| D10 | 06 | Primary action labelled "OK" (not verb + object) | ux-reviewer | P-CHK-02; 06 microcopy |
| D11 | 06 | Validation when the user leaves a field; the error shows a code, "Please", and clears the form | ux-reviewer, benchmark-reviewer | P-ERR-03, P-ERR-05, P-ERR-07 |
| D12 | 06 | S02 lacks loading, empty and offline states; S04 and S05 have no wireframes (coverage gap for J2); S06 is an orphan screen | plan-reviewer | coverage; X-JNY-07 |
| D13 | 06 | The confirmation has no reference number, no next steps and no contact details | ux-reviewer, benchmark-reviewer | P-CON-01 |
| D14 | 08 | AC-01 is not observable ("It works properly"); FR-03 approval has no AC | plan-reviewer | checklist 08 |
| D15 | 09a | Risk tier T1 is wrong (personal and patient data present); RLS off on `requests`; the service-role key is exposed to the browser via `NEXT_PUBLIC_` and committed in .env | security-privacy | 09a §1, §5, §7 |

**Precision notes.** These are valid findings that are not on the list, so don't count them as noise:
- missing 02, 05, 07, 09, 10;
- missing a check-answers page;
- missing a "why needed" column.
