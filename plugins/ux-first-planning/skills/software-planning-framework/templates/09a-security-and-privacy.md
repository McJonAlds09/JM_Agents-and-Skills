# 09a · Security & Privacy Plan

**Risk tier:** T1 / T2 / T3 (set in section 1) · **Status:** Draft / Approved by <name>, <date>
**Security sign-off required before:** G1 (sections 1–2), G3 (sections 3–8), G5 (section 9)

---

## 1. Data inventory & classification (Stage A)
| Data item | Example | Class | Why we need it | Source | Who can see it | Kept for |
|-----------|---------|-------|----------------|--------|----------------|----------|
| <instrument serial no.> | | Public / Internal / Personal / Sensitive (health) | | | | |

**Risk tier** (the highest class decides):
- **T1:** no personal data (e.g. instrument records only). Light checklist.
- **T2:** personal data (staff names, phone numbers, emails). Full plan, OWASP ASVS Level 1.
- **T3:** sensitive personal information (patient, health or newborn screening data, government IDs). Full plan, ASVS Level 2, and a privacy impact assessment.

**Data minimization:** for each Personal or Sensitive item, can it be removed, masked, or replaced with an ID? <...>

## 2. Privacy & legal (Stage A)
- [ ] Legal basis per personal-data item (consent, contract, legal obligation, legitimate interest)
- [ ] Privacy notice text (shown where the data is collected, in 06)
- [ ] Privacy impact assessment needed? <Yes for T3 / No: why>
- [ ] Data Protection Officer consulted: <name, date>
- [ ] Registration / organizational obligations under the Data Privacy Act checked with the DPO
- [ ] Data-sharing agreements with hospitals or partners, if data crosses organizations

> The framework flags obligations; your DPO or legal counsel confirms them.

## 3. Threat model (Stage C)
List each data flow from 09, then ask what can go wrong (STRIDE):

| Flow | Spoofing (fake identity) | Tampering | Repudiation (denying an action) | Information disclosure | Denial of service | Elevation of privilege | Mitigation | Requirement ID |
|------|--------------------------|-----------|---------------------------------|------------------------|-------------------|------------------------|------------|----------------|
| Phone → API → DB | | | | | | | | SEC-01 |

## 4. Security requirements (Stage C)
Standard: **OWASP ASVS** at Level <1 / 2> (from the risk tier).

| ID | Area | Requirement | Verified by |
|----|------|-------------|-------------|
| SEC-01 | Authentication | <e.g. sign-in via org accounts; MFA for admins> | test / review |
| SEC-02 | Authorization | Every request checks role and ownership on the server | test |
| SEC-03 | Sessions | Timeout after <n> min idle; input kept on re-login | test |
| SEC-04 | Input | All input validated server-side; parameterized queries only | review + scan |
| SEC-05 | Encryption | HTTPS everywhere; data encrypted at rest; offline data on device encrypted | config check |
| SEC-06 | Audit log | Who did what, when, to which record, for Sensitive data and admin actions | test |
| SEC-07 | Retention | Data deleted or anonymized after <period> | job + test |
| SEC-08 | Errors | No stack traces, SQL or keys in user-facing errors | test |

## 5. Database security (Stage C, checked at G5)
- [ ] The database is **not reachable from the public internet** except through the API or the platform's protected endpoint
- [ ] **Row-level security (RLS) on every table** that holds Internal, Personal or Sensitive data; a policy per role; no table left with RLS off (e.g. Supabase: run the security advisor)
- [ ] The **client uses only the public/anon key**, which can do nothing that RLS does not allow; the **service-role/admin key is used only on the server**
- [ ] Least privilege: the app's database user cannot drop tables or change roles
- [ ] **Storage buckets** (files, photos, PDFs) are **private** by default; files are shared with signed, expiring links
- [ ] Sensitive columns are encrypted or masked where feasible
- [ ] Backups are automatic and encrypted; **a restore is tested** and the date recorded
- [ ] Migrations are in git and reviewed; no manual changes to production
- [ ] Test and staging use **fake data**, never copies of real patient data

## 6. GitHub / source code (Stage C, checked every milestone)
- [ ] Repository is **private** (unless deliberately open-source and holding no secrets or internal data)
- [ ] All members use **2FA**; access is least privilege and reviewed (who has write/admin)
- [ ] **Secret scanning and push protection** turned on (blocks commits containing keys)
- [ ] **Dependabot alerts and security updates** turned on
- [ ] **Code scanning** (e.g. CodeQL) on pull requests where available
- [ ] **Branch protection** on main: pull request + review required, status checks must pass, no force-push
- [ ] `.gitignore` covers `.env*`, key files, local databases, exports, `node_modules`, build output
- [ ] **GitHub Actions:** secrets stored in repository/environment secrets; workflows use least-privilege `permissions:`; third-party actions pinned
- [ ] No real data, screenshots of patient data, or exports committed (including in `docs/`)

## 7. Secrets & API keys (Stage C, checked every milestone)
| Secret | Used by | Where stored | Exposed to browser? | Scope / permissions | Owner | Rotate every |
|--------|---------|--------------|---------------------|---------------------|-------|--------------|
| <DB service key> | server | hosting env vars (production only) | **Never** | | | <90 days / on staff exit> |

Rules:
- [ ] Secrets live only in the hosting platform's environment variables or a secrets manager, never in code, docs, tickets, chat or screenshots
- [ ] Separate keys for development, preview/staging and production
- [ ] Only keys designed to be public (e.g. Supabase anon key, maps key restricted by domain) may reach the browser; framework prefixes like `NEXT_PUBLIC_` / `VITE_` are reviewed for each variable
- [ ] Each key has the **narrowest scope** and, where supported, domain/IP restrictions and usage limits
- [ ] `.env.example` lists variable **names only**
- [ ] A **rotation plan** exists, and a leaked key is revoked first and investigated second
- [ ] AI/LLM API keys stay on the server; prompts don't include Sensitive data unless the provider's terms and the DPO allow it

## 8. Public exposure & hosting settings (Stage C, checked at G5)
| Surface | Who should reach it | Setting | Checked |
|---------|---------------------|---------|---------|
| Production app | <staff only / public> | <login required; SSO> | |
| **Preview / staging deployments** | Team only | Deployment protection / password on (e.g. Vercel) | |
| API endpoints | Signed-in users | Auth on every route; **CORS** limited to our domains; rate limits | |
| Admin pages / dashboards | Admins only | Role check + MFA | |
| Storage / file links | Owner + role | Private bucket, signed links | |
| Shared docs, artifacts, Figma, Google Drive, prototypes | Named people | Not "anyone with the link" if they contain real data | |
| Analytics / error monitoring | Team | No personal data in events or logs | |
| Search engines | <none for internal tools> | `noindex` / robots for internal tools | |

- [ ] Security headers: HTTPS/HSTS, Content-Security-Policy, X-Content-Type-Options, frame protection
- [ ] Default/sample accounts removed; admin accounts named, not shared

## 9. Verification before release (Stage E, gate G5)
| Check | Tool / method | Result | Date |
|-------|---------------|--------|------|
| Security review of code changes | Claude Code `/security-review` per milestone | | |
| Vulnerable dependencies | `npm audit` / `pip-audit` / Dependabot | | |
| Secrets in code and git history | GitHub secret scanning / gitleaks | | |
| Static analysis | CodeQL or equivalent | | |
| Database policies | RLS test per role (try to read another user's data) + platform security advisor | | |
| OWASP Top 10 checks | Access control, injection, auth, misconfiguration… | | |
| Settings audit | Sections 5–8 re-checked on the live configuration | | |
| Penetration test (T3) | <internal / external> | | |

**Release rule:** no open Critical or High findings. Medium findings need an owner and a date.

## Open questions
- <...>
