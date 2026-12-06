# 11 · QA & User Acceptance

## Test coverage
| Type | What | Who / tool | Pass rule |
|------|------|------------|-----------|
| Unit | Business rules BR-* | Developer | All pass |
| Integration | API operations in 09 | Developer / QA | All pass |
| End-to-end | Each v1 journey incl. failure paths | QA | All pass |
| Acceptance | Every AC in 08 | QA | All pass |
| Usability (re-run) | Tasks in 07 on the real build | UX Researcher | Thresholds met |
| Accessibility | NFR-04 | QA | No blocking issues |
| Security | NFR-03 | QA / Architect | No high-severity issues |

## AC traceability
| AC | Test ID | Result | Date | Notes |
|----|---------|--------|------|-------|

## User acceptance testing (UAT)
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
