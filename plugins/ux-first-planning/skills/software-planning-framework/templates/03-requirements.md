# 03 · Requirements (PRD)

## Functional requirements
| ID | Requirement | User / job | Priority (Must/Should/Could/Won't) | Source |
|----|-------------|------------|------------------------------------|--------|
| FR-01 | When <trigger>, the system shall <response>. | U1 / JTBD1 | Must | <interview, SOP, regulation> |

Write each FR in this form (active voice, one "shall"). Where something is unknown, write `[NEEDS CLARIFICATION: <question>]` inline instead of guessing, then resolve it with the user (≤ 5 questions per round) and write the answer back.

## User stories (prioritized; each one is a slice that can be shipped and tested on its own)
| ID | Priority | As a... | I want to... | So that... | Independent test | Linked FR |
|----|----------|---------|--------------|------------|------------------|-----------|
| US-01 | P1 | <role> | <action> | <benefit> | <how it can be demonstrated alone> | FR-01 |

## Business rules
| ID | Rule | Example |
|----|------|---------|
| BR-01 | <e.g. PM is due every 6 months from last completed PM> | <...> |

## Invariants (must always / never be true)
| ID | Invariant | Why |
|----|-----------|-----|
| INV-01 | <e.g. a PM can never be marked complete without a sign-off> | |

## Roles & permissions
| Role | Create | View | Edit | Approve | Delete |
|------|--------|------|------|---------|--------|

## Data to capture
| Entity | Field | Why needed (requirement or use) | Class (Public / Internal / Personal / Sensitive) | Owner | Retention |
|--------|-------|----------------------------------|--------------------------------------------------|-------|-----------|

## Non-functional requirements
| ID | Area | Requirement |
|----|------|-------------|
| NFR-01 | Performance | <...> |
| NFR-02 | Availability / offline | <...> |
| NFR-03 | Security & privacy | Risk tier <T1/T2/T3>; detailed SEC-* requirements in 09a |
| NFR-04 | Accessibility | <...> |
| NFR-05 | Devices & responsiveness | <phone / tablet / desktop> |

## Integrations
| System | Direction (in/out) | Data | How (API, file, manual) |
|--------|--------------------|------|-------------------------|

## Options considered (for each major product decision)
| Decision | Option A | Option B | Option C | Recommendation & why |
|----------|----------|----------|----------|----------------------|

## Assumptions
- [ASSUMED] <...>

## Open questions
- <...>
