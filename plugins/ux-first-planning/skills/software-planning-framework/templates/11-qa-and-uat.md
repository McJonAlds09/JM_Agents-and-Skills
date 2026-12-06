# 11 · QA & User Acceptance

## Test coverage
| Type | What | Who / tool | Pass rule |
|------|------|------------|-----------|
| Unit | Business rules BR-* | Developer | All pass |
| Integration | API operations in 09 | Developer / QA | All pass |
| End-to-end | Each v1 journey incl. failure paths | QA | All pass |
| Acceptance | Every AC in 08 | QA | All pass |
| Task budget | Each journey's budget in 04 (taps, fields, screens) as an automated flow test | QA | Within budget |
| Unhappy paths | Every failure path in 04, incl. session expiry, double submit, back/refresh | QA | No dead ends |
| Usability (re-run) | Tasks in 07 on the real build | UX Researcher | Thresholds met |
| Accessibility | NFR-04 | QA | No blocking issues |
| Security | NFR-03 | QA / Architect | No high-severity issues |

## Production readiness
- [ ] Security verification table in 09a section 9 complete; no open Critical/High findings
- [ ] Database, GitHub, secrets and public-exposure settings (09a sections 5–8) re-checked on live configuration
- [ ] Privacy: data stored matches 09; Data Privacy Act obligations met
- [ ] Backups and restore tested
- [ ] Error monitoring / logs in place
- [ ] Data migration (12) rehearsed on a copy

## AC traceability
| AC | Test ID | Result | Date | Notes |
|----|---------|--------|------|-------|

## User acceptance testing (UAT)
**Session status:** testing / partial / complete / diagnosed (so a session can resume)

| # | Test | Expected (what the user should see) | Result (pass / issue) | User's words, verbatim (for issues) |
|---|------|--------------------------------------|------------------------|--------------------------------------|

- Participants: <real users, by role>
- Scenarios: <journeys J1..Jn in their own environment>
- Sign-off by: <name / role>

## Defects
| ID | Found in | Severity (1–4) | Description | Status |
|----|----------|----------------|-------------|--------|

## Release decision
- [ ] All Must AC pass
- [ ] No severity 1–2 defects open
- [ ] UAT signed off
- [ ] Training / user guide ready
- **Decision:** Release / Hold — by <name>, <date>
