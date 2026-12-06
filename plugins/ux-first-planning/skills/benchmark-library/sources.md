# Source Registry

**Status values**
- **registered:** known and graded, but not yet distilled into cards.
- **distilled:** turned into exemplar or pattern cards.
- **verified-in-eval:** its rules caught real defects in a framework eval.

Paid and private sources are listed in `~/.claude/benchmarks/sources-local.md`, never here.

## Tier A: standards and research-backed guidance
| ID | Source | Licence | Location | Best for | Status | Last checked |
|----|--------|---------|----------|----------|--------|--------------|
| A-GOVUK-DS | GOV.UK Design System: patterns & components | MIT (code/docs repo), © Crown | github.com/alphagov/govuk-design-system @c9298e1 | 05, 06, 08, 11 | distilled (patterns/*) | 2026-12-06 |
| A-GOVUK-SM | GOV.UK Service Manual (user research, service standard, form design) | OGL v3 | gov.uk/service-manual | 02, 04, 07 | registered | 2026-12-06 |
| A-NHS-SM | NHS digital service manual & design system (health context, content style) | MIT | github.com/nhsuk/nhsuk-service-manual @bee8744 | 05, 06 (health wording, NHS-number-style ID entry) | registered | 2026-12-06 |
| A-USWDS | U.S. Web Design System | Public domain (US) / CC0 | github.com/uswds/uswds-site @af13d80 | 06 components, accessibility | registered | 2026-12-06 |
| A-WCAG22 | WCAG 2.2 (W3C) | W3C document licence | w3.org/TR/WCAG22 | 03 NFR, 06, 11 | registered | 2026-12-06 |
| A-ASVS | OWASP Application Security Verification Standard | CC BY-SA 4.0 | owasp.org/www-project-application-security-verification-standard | 09a, 11 | registered | 2026-12-06 |
| A-OWASP10 | OWASP Top 10 | CC BY-SA 4.0 | owasp.org/Top10 | 09a, 11 | registered | 2026-12-06 |
| A-ISO9241 | ISO 9241-210 Human-centred design for interactive systems | Paid standard (reference only) | iso.org | process | registered | 2026-12-06 |
| A-IEC62366 | IEC 62366-1 Usability engineering for medical devices | Paid standard (reference only) | iec.ch | when software is part of or controls a medical device | registered | 2026-12-06 |
| A-NNG | Nielsen Norman Group research (10 heuristics, form design, error messages) | Proprietary articles: cite and link, don't copy | nngroup.com | 06, 07 heuristic review | registered | 2026-12-06 |
| A-RA10173 | Philippine Data Privacy Act (RA 10173) + NPC issuances | Public law | privacy.gov.ph | 09a, 12 | registered | 2026-12-06 |

## Tier B: proven practice (frameworks and design systems)
| ID | Source | Licence | Location | Best for | Status | Last checked |
|----|--------|---------|----------|----------|--------|--------------|
| B-SPECKIT | github/spec-kit | MIT | github.com/github/spec-kit @be0c8d6 | 03, 08, process (clarify, analyze, checklists) | distilled | 2026-12-06 |
| B-BMAD | BMAD-METHOD | MIT | github.com/bmad-code-org/BMAD-METHOD @c978bf8 | 01–03, 06 rubrics, retros | distilled | 2026-12-06 |
| B-OPENSPEC | OpenSpec | MIT | github.com/Fission-AI/OpenSpec @7413e41 | change proposals | distilled | 2026-12-06 |
| B-GSD | get-shit-done | MIT | github.com/gsd-build/get-shit-done @bdcaab2 | 06 UI contract, 11 UAT, status | distilled | 2026-12-06 |
| B-PES | product-engineer-skills | MIT | github.com/Trystan-SA/product-engineer-skills @5e0534c | 01, 04 budgets, 07, 12 | distilled | 2026-12-06 |
| B-SUPERPOWERS | superpowers | MIT | github.com/obra/superpowers @22f0b46 | options, TDD, review, skill testing | distilled | 2026-12-06 |
| B-MATERIAL | Material Design 3 | Apache 2.0 (code) / docs © Google | m3.material.io | Android-style mobile patterns | registered | 2026-12-06 |
| B-HIG | Apple Human Interface Guidelines | Proprietary: cite only | developer.apple.com/design | iOS patterns | registered | 2026-12-06 |
| B-CARBON | IBM Carbon (data-heavy enterprise UIs, tables) | Apache 2.0 | github.com/carbon-design-system | dashboards, data tables | registered | 2026-12-06 |

## Tier C: expert, paid or proprietary
Kept local only: `~/.claude/benchmarks/sources-local.md`.

## Tier D: observed examples (screenshots and teardowns)
Project-specific: `docs/plan/<slug>/benchmarks/`. General: `~/.claude/benchmarks/screens/`.

## Next sources to distill (priority order)
1. A-NHS-SM: health-context content and ID-entry patterns (most relevant to newborn screening tools).
2. A-WCAG22 → an accessibility exemplar card.
3. A-ASVS L1/L2 → a security exemplar card mapped to 09a SEC-*.
4. B-CARBON → data tables and dashboard patterns (service manager reports).
5. A-GOVUK-SM → research-plan and interview exemplar.
