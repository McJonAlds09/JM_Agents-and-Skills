# 06 · Wireframes
**Status:** Draft

### S02 · New request form
Fields: Part number*, Quantity*, Urgency*, Your name*, Mobile*, Lab name*, Hospital*, Instrument serial*
Primary action: [OK]
Validation: each field is checked when the user leaves it.

| State | What the user sees |
|-------|--------------------|
| Error | "Error 422: invalid input. Please try again." and the form is cleared |
| Success | Goes to S03 |

### S03 · Submitted
"Thank you." [Home]

### S06 · Admin settings
Change approval rules.

## Coverage check
| Journey step | Screen |
|--------------|--------|
| J1.1 | S01 |
| J1.2–J1.3 | S02 |
| J1.4 | S03 |
