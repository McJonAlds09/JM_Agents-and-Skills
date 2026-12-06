# 09 · System Design

Written only after the UX (04–07) is approved. The design serves the journeys;
it does not change them. Any change to an approved journey goes back to the user.

## Architecture overview
```
<client(s)> → <API / backend> → <database> ; <integrations>
```
- Platform choice and why: <web app / PWA / mobile / desktop>
- Hosting: <...>

## Options considered
| Decision | Options | Trade-offs | Choice & why |
|----------|---------|------------|--------------|
| Platform | <PWA / native / desktop> | | |
| Backend & database | | | |

## Data model
| Entity | Fields (type) | Relations | Notes |
|--------|---------------|-----------|-------|

## API / operations
| Operation | Used by screen | Input | Output | Auth |
|-----------|----------------|-------|--------|------|
| <listDuePMs> | S01 | <...> | <...> | engineer |

## Authentication & authorization
- Sign-in method: <...>
- Role enforcement: <server-side, per FR roles table in 03>

## Offline, sync and conflicts (if relevant)
<...>

## Security & privacy
- Personal / patient data stored: <none / what / where>
- Encryption, backups, audit log: <...>

## Risks
| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|

## Open questions
- <...>
