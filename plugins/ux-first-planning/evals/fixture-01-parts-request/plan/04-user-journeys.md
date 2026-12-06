# 04 · User Journeys
**Status:** Draft

## J1 · Submit a parts request (U1, FR-01)
**Trigger:** Lab notices low stock. **End state:** Request submitted.
**Task budget:** taps ≤ 8 · fields ≤ 3 · screens ≤ 3

| Step | User does | System does | Screen |
|------|-----------|-------------|--------|
| J1.1 | Opens portal, signs in | Shows home | S01 |
| J1.2 | Taps "New request" | Shows form | S02 |
| J1.3 | Enters part number, quantity, urgency, name, mobile, lab name, hospital, instrument serial | Validates | S02 |
| J1.4 | Taps Submit | Saves request | S03 |

### Failure paths
| ID | What goes wrong | At step | What the user sees | How they recover |
|----|-----------------|---------|--------------------|------------------|
| J1-F1 | Invalid part number | J1.3 | Error message | Fix and resubmit |

## J2 · Track a request (U1, FR-04)
| Step | User does | System does | Screen |
|------|-----------|-------------|--------|
| J2.1 | Opens "My requests" | Lists requests | S04 |
| J2.2 | Opens a request | Shows status | S05 |
