# 09a · Security & Privacy
**Risk tier:** T1 (no personal data)

## 5. Database security
- Supabase. RLS is enabled on the `profiles` table. The `requests` table has RLS off to keep queries simple.
- The web app uses the service-role key so coordinators can see everything.

## 7. Secrets & API keys
| Secret | Used by | Where stored | Exposed to browser? |
|--------|---------|--------------|---------------------|
| SUPABASE_SERVICE_ROLE_KEY | web app | `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` in .env, committed for the team | Yes |
