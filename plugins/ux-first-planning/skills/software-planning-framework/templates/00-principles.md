# 00 · Project Principles

Every agent reads this first. Each gate checks the deliverable against it.
Change it only with the user's approval; record the change in 00-status-and-decisions.

**Version:** 1.0 · **Approved by:** <name>, <date>

## Users and language
- <e.g. Plain English; Filipino labels where users asked for them>
- <e.g. Designed for the least technical user named in 02>

## Platform and connectivity
- <e.g. Mobile first; works offline at hospitals with weak signal>

## Data and privacy
- Risk tier: <T1 / T2 / T3> (from 09a)
- Collect the least data needed; no real patient data in test environments
- Secrets never in code, docs or chat; repository private; previews protected
- <e.g. Comply with the Data Privacy Act of 2012 (RA 10173); store no patient identifiers unless 03 requires them>

## UX rules
- Every key task fits its budget in 04 (taps, fields, screens).
- No dead ends: every screen has a way forward and a way back.
- Every error message says what happened and what to do next.

## Engineering rules
- <e.g. Simplest stack that meets the NFRs; tests for every acceptance criterion; code review before QA>

## Process rules
- No stage starts before the previous gate is approved.
- The coding agent makes no product or UX decisions.

## Amendments
| Version | Date | Change | Approved by |
|---------|------|--------|-------------|
| 1.0 | | Initial | |
