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
- Optional Circle listing remains on `/daftar/circle` after verification. Interest, segment, and capabilities can be published; email and phone stay private unless the member opts in.
- Production member records persist in Supabase when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set. Apply `supabase/migrations/001_members.sql` first. Local development falls back to `data/member-store.json`.
- Verification and welcome mail use Resend (`RESEND_API_KEY`) or SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`). Set `APP_BASE_URL` and `SESSION_SECRET` on Vercel. Welcome and verification mail reply to `jaman@afrixasia.org` unless `MAIL_REPLY` is set.

Market figures are historical references, not live orders or inventory. A missing row is not zero demand.
