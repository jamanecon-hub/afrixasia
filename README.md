# AfriXAsia Market Observatory

Source rebuild of the AfriXAsia market intelligence site: home, interactive globe, economic series, media brief, membership, and the public data API.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run preview
```

## What is included

- Pages: `/`, `/data-pasar`, `/open-data`, `/daily-brief`, `/marketplace`, `/daftar`, `/kualitas-data`, `/api-docs`, `/privasi`, `/anggota/:id`
- English, Indonesian, and French copy, with the language stored in the browser
- Research filters carried across pages in the URL (`ctx=1`) and session storage
- World Bank WDI snapshot (2015–2025, 104 economies, 17 indicators) and the 10 October 2026 market reference snapshot
- Public JSON/CSV endpoints under `/api/*`
- Member sign-up on `/daftar` collects name, email, password, organization, title, country, sector, corridor, and bio. The account stays unverified until the member opens the email link at `/verify-email`. After verification, `/dashboard` shows a desk tailored to that profile, plus the membership card.
- Returning members sign in at `/masuk`. Sessions use an HTTP-only signed cookie.
- Google and LinkedIn buttons appear on `/daftar` and `/masuk` only when the matching OAuth credentials are set. A verified provider email opens the account immediately. Incomplete OAuth profiles go through `/lengkapi-profil` before the dashboard.
- Optional Circle listing remains on `/daftar/circle` after verification. Interest, segment, and capabilities can be published; email and phone stay private unless the member opts in.
- Production member records persist in Supabase when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set. Apply `supabase/migrations/001_members.sql` first. Apply `supabase/migrations/002_members_scale.sql` for OAuth columns and durable rate limits; the API still runs if `002` is not applied yet, storing the extra fields in `members.profile`. Local development falls back to `data/member-store.json`.
- Verification and welcome mail prefer Postmark, then Resend, then Plunk, then SMTP. Reply-to is `jaman@afrixasia.org` unless `MAIL_REPLY` is set.
- When `LOOPS_API_KEY` is set, newly verified members are upserted into Loops and a `member_verified` event is sent for newsletters and onboarding sequences. Dashboard profile edits re-sync the same contact. Loops failures never block verification or profile saves.

Market figures are historical references, not live orders or inventory. A missing row is not zero demand.

## Production environment

Set these on Vercel (or the production host). Keep secrets out of the repository.

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only PostgREST key |
| `SESSION_SECRET` | Signs session and OAuth state cookies |
| `APP_BASE_URL` | Public origin, for example `https://afrixasia.org` |
| `POSTMARK_SERVER_TOKEN` | First-choice transactional mail |
| `POSTMARK_MESSAGE_STREAM` | Optional Postmark stream, default `outbound` |
| `RESEND_API_KEY` | Used when Postmark is unset |
| `PLUNK_SECRET_KEY` | Used when Postmark and Resend are unset |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` `SMTP_SECURE` | Gmail or other SMTP fallback |
| `MAIL_FROM` | From header, default `AfriXAsia Secretariat <secretariat@afrixasia.org>` |
| `MAIL_REPLY` | Reply-to, default `jaman@afrixasia.org` |
| `GOOGLE_CLIENT_ID` `GOOGLE_CLIENT_SECRET` | Enables Google sign-up and sign-in |
| `LINKEDIN_CLIENT_ID` `LINKEDIN_CLIENT_SECRET` | Enables LinkedIn OpenID Connect (`openid profile email`) |
| `TURNSTILE_SITE_KEY` `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile on `/daftar`; bypassed when unset |
| `CRM_WEBHOOK_URL` | Optional webhook after first verification or OAuth onboarding |
| `CRM_WEBHOOK_SECRET` | Optional HMAC-SHA256 secret for `X-AfriXAsia-Signature` |
| `LOOPS_API_KEY` | Optional Loops API key. When unset, contact sync is skipped |
| `LOOPS_USER_GROUP` | Optional Loops user group, default `AfriXAsia Member` |
| `LOOPS_MAILING_LISTS` | Optional JSON object or comma-separated Loops mailing list IDs to subscribe verified members |
| `LOOPS_API_URL` | Optional Loops API origin override for local mocks, default `https://app.loops.so` |

OAuth callback URLs:

- `https://afrixasia.org/api/auth/oauth/google/callback`
- `https://afrixasia.org/api/auth/oauth/linkedin/callback`

`vercel.json` pins functions to `sin1` (Singapore). Hobby plans may use one region; this setting stays within that limit.

Mail provider priority: Postmark → Resend → Plunk → SMTP. The live Gmail SMTP path continues to work when only `SMTP_*` is set.
